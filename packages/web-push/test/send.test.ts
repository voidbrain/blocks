import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createECDH, randomBytes } from 'node:crypto';
import * as api from '../src/index.ts';
import { generateVapidKeys, sendWebPush } from '../src/index.ts';
import { decrypt } from './decrypt.ts';

function setup() {
  const ua = createECDH('prime256v1');
  ua.generateKeys();
  const auth = randomBytes(16);
  const subscription = {
    endpoint: 'https://push.example.com/send/SECRET-TOKEN-123',
    p256dh: ua.getPublicKey().toString('base64url'),
    auth: auth.toString('base64url'),
  };
  const vapid = { ...generateVapidKeys(), subject: 'https://example.org/app' };
  return { ua, auth, subscription, vapid };
}

type Seen = { url: string; init: RequestInit };
function fake(response: () => Response) {
  const seen: Seen[] = [];
  const fn = (async (url: string, init: RequestInit) => {
    seen.push({ url, init });
    return response();
  }) as unknown as typeof fetch;
  return { fn, seen };
}

test('the public API is the five functions of the design (Grover docs/decisions/web-push-shared-code.md)', () => {
  assert.deepEqual(Object.keys(api).sort(), [
    'buildVapidHeader',
    'encryptPayload',
    'generateVapidKeys',
    'sendWebPush',
    'validateVapidSubject',
  ]);
});

test('sendWebPush: 201 posts the encrypted payload with VAPID and aes128gcm headers', async () => {
  const { ua, auth, subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  const res = await sendWebPush(subscription, { title: 'Hello' }, vapid, fn);
  assert.deepEqual(res, { ok: true, status: 201, expired: false });
  assert.equal(seen.length, 1);
  const { url, init } = seen[0]!;
  assert.equal(url, subscription.endpoint);
  assert.equal(init.method, 'POST');
  assert.equal(init.redirect, 'error');
  const headers = init.headers as Record<string, string>;
  assert.match(headers.Authorization!, /^vapid t=[\w-]+\.[\w-]+\.[\w-]+, k=[\w-]+$/);
  assert.equal(headers['Content-Encoding'], 'aes128gcm');
  assert.equal(headers['Content-Type'], 'application/octet-stream');
  assert.equal(headers.TTL, '86400');
  assert.equal(headers.Urgency, 'normal');
  const body = Buffer.from(init.body as Uint8Array);
  assert.equal(headers['Content-Length'], String(body.length));
  assert.equal(decrypt(body, ua, auth).toString('utf8'), '{"title":"Hello"}');
  const claims = JSON.parse(
    Buffer.from(headers.Authorization!.split(' ')[1]!.slice(2).split('.')[1]!, 'base64url').toString(),
  );
  assert.equal(claims.sub, 'https://example.org/app');
  assert.equal(claims.aud, 'https://push.example.com');
});

test('sendWebPush: a string payload is sent as is', async () => {
  const { ua, auth, subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  await sendWebPush(subscription, 'plain text', vapid, fn);
  assert.equal(decrypt(Buffer.from(seen[0]!.init.body as Uint8Array), ua, auth).toString('utf8'), 'plain text');
});

test('sendWebPush: 404 and 410 mean the subscription expired', async () => {
  for (const status of [404, 410]) {
    const { subscription, vapid } = setup();
    const res = await sendWebPush(subscription, {}, vapid, fake(() => new Response('Gone', { status })).fn);
    assert.equal(res.ok, false);
    assert.equal(res.status, status);
    assert.equal(res.expired, true);
  }
});

test("sendWebPush: a 403 keeps the subscription and reports the push service's reason (NERV B-134)", async () => {
  const { subscription, vapid } = setup();
  const res = await sendWebPush(
    subscription,
    {},
    vapid,
    fake(() => new Response('{"reason":"BadJwtToken"}', { status: 403 })).fn,
  );
  assert.deepEqual(res, { ok: false, status: 403, expired: false, reason: 'BadJwtToken' });
});

test('sendWebPush: a text reason is cut to 120 printable characters; an empty body has none', async () => {
  const { subscription, vapid } = setup();
  const long = await sendWebPush(
    subscription,
    {},
    vapid,
    fake(() => new Response(`bad\u0000\u001b[31m${'x'.repeat(300)}`, { status: 400 })).fn,
  );
  assert.equal(long.reason!.length, 120);
  assert.match(long.reason!, /^[\x20-\x7e]+$/);
  const empty = await sendWebPush(subscription, {}, vapid, fake(() => new Response('', { status: 500 })).fn);
  assert.deepEqual(empty, { ok: false, status: 500, expired: false });
});

test('sendWebPush: the subject is required and checked before anything is sent', async () => {
  const { subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  await assert.rejects(
    sendWebPush(subscription, {}, { publicKey: vapid.publicKey, privateKey: vapid.privateKey } as typeof vapid, fn),
    /VAPID subject/,
  );
  await assert.rejects(
    sendWebPush(subscription, {}, { ...vapid, subject: 'mailto:x@agency.local' }, fn),
    /VAPID subject/,
  );
  assert.equal(seen.length, 0);
});

test('sendWebPush: malformed subscription keys are refused before anything is sent, without the endpoint token', async () => {
  const { subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  for (const bad of [{ p256dh: 'AAAA' }, { auth: 'AAAA' }]) {
    await assert.rejects(sendWebPush({ ...subscription, ...bad }, {}, vapid, fn), (e: Error) => {
      assert.match(e.message, /p256dh|auth/);
      assert.doesNotMatch(e.message, /SECRET-TOKEN/);
      return true;
    });
  }
  assert.equal(seen.length, 0);
});

test('review F-001-T03: a send gives up after a timeout (the endpoint is the subscriber’s)', async () => {
  const { subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  await sendWebPush(subscription, {}, vapid, fn);
  assert.ok(seen[0]!.init.signal instanceof AbortSignal);
});

test('review F-001-T03: a failure body is read up to 4 KB, never to its end', async () => {
  const { subscription, vapid } = setup();
  let pulled = 0;
  const endless = new ReadableStream<Uint8Array>({
    pull(controller) {
      pulled += 1024;
      controller.enqueue(new TextEncoder().encode('y'.repeat(1024)));
    },
  });
  const res = await sendWebPush(subscription, {}, vapid, fake(() => new Response(endless, { status: 500 })).fn);
  assert.equal(res.reason, 'y'.repeat(120));
  assert.ok(pulled <= 8 * 1024, `pulled ${pulled} bytes`);
});

test('audit 2026-12-16: a failure body whose cancel fails still gives its reason', async () => {
  const { subscription, vapid } = setup();
  const stubborn = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.enqueue(new TextEncoder().encode('z'.repeat(4096)));
    },
    cancel() {
      throw new Error('invented cancel failure');
    },
  });
  const res = await sendWebPush(subscription, {}, vapid, fake(() => new Response(stubborn, { status: 500 })).fn);
  assert.equal(res.reason, 'z'.repeat(120));
});

test('review F-001-T03: a JSON null or non-ASCII reason is handled', async () => {
  const { subscription, vapid } = setup();
  const nul = await sendWebPush(subscription, {}, vapid, fake(() => new Response('null', { status: 400 })).fn);
  assert.equal(nul.reason, 'null');
  const accent = await sendWebPush(
    subscription,
    {},
    vapid,
    fake(() => new Response('{"reason":"città"}', { status: 400 })).fn,
  );
  assert.equal(accent.reason, 'citt ');
});

test('review F-001-T03: a fetch rejection reaches the caller', async () => {
  const { subscription, vapid } = setup();
  const fn = (async () => {
    throw new TypeError('fetch failed');
  }) as unknown as typeof fetch;
  await assert.rejects(sendWebPush(subscription, {}, vapid, fn), /fetch failed/);
});

test('review F-001-T03: a Buffer payload is sent as its bytes, not as JSON', async () => {
  const { ua, auth, subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  await sendWebPush(subscription, Buffer.from('raw bytes'), vapid, fn);
  assert.equal(decrypt(Buffer.from(seen[0]!.init.body as Uint8Array), ua, auth).toString('utf8'), 'raw bytes');
});

test('review F-001-T03: plain http is refused except on loopback (tests and local relays)', async () => {
  const { subscription, vapid } = setup();
  const { fn, seen } = fake(() => new Response('', { status: 201 }));
  await assert.rejects(
    sendWebPush({ ...subscription, endpoint: 'http://push.example.com/x' }, {}, vapid, fn),
    /endpoint/,
  );
  assert.equal(seen.length, 0);
  for (const endpoint of ['http://127.0.0.1:8080/x', 'http://localhost:8080/x', 'http://[::1]:8080/x'])
    assert.equal((await sendWebPush({ ...subscription, endpoint }, {}, vapid, fn)).ok, true, endpoint);
});
