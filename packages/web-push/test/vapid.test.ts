import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPublicKey, verify } from 'node:crypto';
import { buildVapidHeader, generateVapidKeys, validateVapidSubject } from '../src/index.ts';

const SUBJECT = 'mailto:owner@example.org';

function parse(header: string) {
  const m = /^vapid t=([\w-]+)\.([\w-]+)\.([\w-]+), k=([\w-]+)$/.exec(header);
  assert.ok(m, header);
  const json = (s: string) => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));
  return {
    head: json(m[1]!),
    claims: json(m[2]!),
    signed: `${m[1]}.${m[2]}`,
    sig: Buffer.from(m[3]!, 'base64url'),
    k: m[4]!,
  };
}

function publicKeyOf(raw: string) {
  const [x, y] = [Buffer.from(raw, 'base64url').subarray(1, 33), Buffer.from(raw, 'base64url').subarray(33)];
  return createPublicKey({
    key: { kty: 'EC', crv: 'P-256', x: x.toString('base64url'), y: y.toString('base64url') },
    format: 'jwk',
  });
}

test('generateVapidKeys: a raw uncompressed P-256 public key and a PKCS#8 PEM private key', () => {
  const keys = generateVapidKeys();
  const raw = Buffer.from(keys.publicKey, 'base64url');
  assert.equal(raw.length, 65);
  assert.equal(raw[0], 0x04);
  assert.match(keys.privateKey, /^-----BEGIN PRIVATE KEY-----\n/);
  assert.notEqual(generateVapidKeys().publicKey, keys.publicKey);
});

test('buildVapidHeader: an ES256 JWT for the endpoint origin, signed by the key it names (RFC 8292)', () => {
  const keys = generateVapidKeys();
  const before = Math.floor(Date.now() / 1000);
  const h = parse(buildVapidHeader('https://push.example.com/v1/sub-123?x=1', keys, SUBJECT, 3600));
  assert.deepEqual(h.head, { alg: 'ES256', typ: 'JWT' });
  assert.equal(h.claims.aud, 'https://push.example.com');
  assert.equal(h.claims.sub, SUBJECT);
  assert.ok(h.claims.exp >= before + 3600 && h.claims.exp <= before + 3601);
  assert.equal(h.k, keys.publicKey);
  assert.equal(h.sig.length, 64, 'raw r||s signature');
  assert.equal(
    verify('sha256', Buffer.from(h.signed), { key: publicKeyOf(h.k), dsaEncoding: 'ieee-p1363' }, h.sig),
    true,
  );
});

test('buildVapidHeader: expiry defaults to 12 hours and is refused above 24 hours or below 1 second', () => {
  const keys = generateVapidKeys();
  const now = Math.floor(Date.now() / 1000);
  const exp = parse(buildVapidHeader('https://push.example.com/x', keys, SUBJECT)).claims.exp;
  assert.ok(exp >= now + 12 * 3600 && exp <= now + 12 * 3600 + 1);
  assert.doesNotThrow(() => buildVapidHeader('https://push.example.com/x', keys, SUBJECT, 24 * 3600));
  for (const bad of [24 * 3600 + 1, 0, -5, 1.5, Number.NaN])
    assert.throws(() => buildVapidHeader('https://push.example.com/x', keys, SUBJECT, bad), /expSeconds/);
});

test('buildVapidHeader: the subject is required and checked (NERV B-134: Apple refused a .local mailto)', () => {
  const keys = generateVapidKeys();
  assert.throws(
    () => buildVapidHeader('https://web.push.apple.com/x', keys, undefined as unknown as string),
    /VAPID subject/,
  );
  assert.throws(
    () => buildVapidHeader('https://web.push.apple.com/x', keys, 'mailto:nerv@agency.local'),
    /VAPID subject/,
  );
});

test('buildVapidHeader: an endpoint that is not an http(s) URL is refused', () => {
  const keys = generateVapidKeys();
  for (const bad of ['not a url', 'ftp://push.example.com/x', '', 'http://push.example.com/x'])
    assert.throws(() => buildVapidHeader(bad, keys, SUBJECT), /endpoint/);
});

test('validateVapidSubject: an https URL or a mailto with a dotted public domain (NERV B-134 cases)', () => {
  for (const ok of ['https://github.com/voidbrain/nerv', 'mailto:owner@example.org'])
    assert.equal(validateVapidSubject(ok), ok);
  for (const bad of [
    'mailto:nerv@agency.local',
    'mailto:me@localhost',
    'mailto:me@host',
    'http://example.org',
    'https://localhost/x',
    'https://printer.local/x',
    'https://a.localhost/x',
    'nerv',
    '',
    `https://example.org/${'a'.repeat(300)}`,
    'https://nerv.local.',
    'https://localhost.',
    'mailto:a@b.local.',
    'mailto:a@host.local?x=1',
    'https://192.168.1.10',
    'https://[::1]/x',
    'mailto:a@10.0.0.1',
    42,
    undefined,
  ])
    assert.throws(() => validateVapidSubject(bad), /VAPID subject/, String(bad));
});
