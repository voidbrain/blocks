import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createECDH, randomBytes } from 'node:crypto';
import { encryptPayload } from '../src/index.ts';
import { encryptPayloadWith, MAX_PAYLOAD_BYTES } from '../src/encrypt.ts';
import { decrypt } from './decrypt.ts';

const b64 = (s: string) => Buffer.from(s, 'base64url');

// RFC 8291 Section 5 and Appendix A (https://www.rfc-editor.org/rfc/rfc8291.txt).
const RFC = {
  plaintext: b64('V2hlbiBJIGdyb3cgdXAsIEkgd2FudCB0byBiZSBhIHdhdGVybWVsb24'),
  asPrivate: b64('yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw'),
  uaPublic: b64('BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4'),
  uaPrivate: b64('q1dXpw3UpT5VOmu_cf_v6ih07Aems3njxI-JWgLcM94'),
  auth: b64('BTBZMqHH6r4Tts7J_aSIgg'),
  salt: b64('DGv6ra1nlYgDCS1FRnbzlw'),
  header: b64(
    'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8',
  ),
  ciphertext: b64('8pfeW0KbunFT06SuDKoJH9Ql87S1QUrdirN6GcG7sFz1y1sqLgVi1VhjVkHsUoEsbI_0LpXMuGvnzQ'),
};

function client() {
  const ua = createECDH('prime256v1');
  ua.generateKeys();
  return { ua, auth: randomBytes(16) };
}

test('RFC 8291 Section 5: the example message encrypts to the published body', () => {
  const body = encryptPayloadWith(RFC.plaintext, RFC.uaPublic, RFC.auth, { salt: RFC.salt, privateKey: RFC.asPrivate });
  assert.equal(body.toString('base64url'), Buffer.concat([RFC.header, RFC.ciphertext]).toString('base64url'));
});

test('RFC 8291 Section 5: the user agent decrypts the published body', () => {
  const ua = createECDH('prime256v1');
  ua.setPrivateKey(RFC.uaPrivate);
  assert.deepEqual(ua.getPublicKey(), RFC.uaPublic);
  const plain = decrypt(Buffer.concat([RFC.header, RFC.ciphertext]), ua, RFC.auth);
  assert.equal(plain.toString('utf8'), 'When I grow up, I want to be a watermelon');
});

test('encryptPayload: a string or a Buffer round-trips, with a fresh salt and key each time', () => {
  const { ua, auth } = client();
  const text = JSON.stringify({ message: 'Meeting at noon', id: 'rem-1' });
  const a = encryptPayload(text, ua.getPublicKey(), auth);
  const b = encryptPayload(Buffer.from(text), ua.getPublicKey(), auth);
  assert.equal(decrypt(a, ua, auth).toString('utf8'), text);
  assert.equal(decrypt(b, ua, auth).toString('utf8'), text);
  assert.notDeepEqual(a.subarray(0, 16), b.subarray(0, 16), 'salt differs');
  assert.notDeepEqual(a.subarray(21, 86), b.subarray(21, 86), 'application server key differs');
});

test('encryptPayload: the largest payload a push service must accept fits; one byte more is refused', () => {
  const { ua, auth } = client();
  assert.equal(MAX_PAYLOAD_BYTES, 3993);
  const body = encryptPayload(Buffer.alloc(MAX_PAYLOAD_BYTES, 0x61), ua.getPublicKey(), auth);
  assert.equal(body.length, 4096);
  assert.equal(decrypt(body, ua, auth).length, MAX_PAYLOAD_BYTES);
  assert.throws(() => encryptPayload(Buffer.alloc(MAX_PAYLOAD_BYTES + 1), ua.getPublicKey(), auth), /payload/);
});

test('encryptPayload: a malformed p256dh or auth secret is refused without echoing it', () => {
  const { ua, auth } = client();
  const pub = ua.getPublicKey();
  for (const bad of [Buffer.alloc(0), pub.subarray(0, 64), Buffer.concat([Buffer.from([0x02]), pub.subarray(1)])])
    assert.throws(() => encryptPayload('x', bad, auth), /p256dh/);
  const offCurve = Buffer.concat([Buffer.from([0x04]), Buffer.alloc(64, 1)]);
  assert.throws(() => encryptPayload('x', offCurve, auth), /p256dh/);
  for (const bad of [Buffer.alloc(0), Buffer.alloc(15), Buffer.alloc(17)])
    assert.throws(() => encryptPayload('x', pub, bad), /auth/);
  try {
    encryptPayload('x', pub, Buffer.from('secret-auth-xyz!!'));
  } catch (e) {
    assert.doesNotMatch(String(e), /secret-auth/);
  }
});

test('review F-001-T03: the internal entry point refuses a salt that is not 16 bytes', () => {
  assert.throws(() => encryptPayloadWith('x', RFC.uaPublic, RFC.auth, { salt: Buffer.alloc(8) }), /salt/);
});
