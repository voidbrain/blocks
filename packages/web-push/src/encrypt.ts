import { createCipheriv, createECDH, hkdfSync, randomBytes } from 'node:crypto';

/** Record size written in the header; one record holds the whole message (RFC 8291 Section 4). */
const RECORD_SIZE = 4096;
/** The largest payload a push service must accept: 4096 bytes of body less the 86-byte header, 16-byte tag and delimiter. */
export const MAX_PAYLOAD_BYTES = 3993;

/** RFC 8291 `aes128gcm` body for one subscription, with a fresh salt and application server key. */
export function encryptPayload(payload: string | Buffer, p256dh: Buffer, auth: Buffer): Buffer {
  return encryptPayloadWith(payload, p256dh, auth, { salt: randomBytes(16) });
}

/**
 * Internal: the same with a given salt and, for the RFC 8291 test vector, a given application server private key.
 * Never exported from the package: a reused salt or key breaks the encryption.
 */
export function encryptPayloadWith(
  payload: string | Buffer,
  p256dh: Buffer,
  auth: Buffer,
  fixed: { salt: Buffer; privateKey?: Buffer },
): Buffer {
  if (!Buffer.isBuffer(fixed.salt) || fixed.salt.length !== 16) throw new Error('Invalid salt: 16 bytes are expected.');
  if (!Buffer.isBuffer(p256dh) || p256dh.length !== 65 || p256dh[0] !== 0x04)
    throw new Error('Invalid subscription p256dh: an uncompressed P-256 public key of 65 bytes is expected.');
  if (!Buffer.isBuffer(auth) || auth.length !== 16)
    throw new Error('Invalid subscription auth: a 16-byte secret is expected.');
  const plain = typeof payload === 'string' ? Buffer.from(payload, 'utf8') : payload;
  if (plain.length > MAX_PAYLOAD_BYTES) throw new Error(`Invalid payload: at most ${MAX_PAYLOAD_BYTES} bytes.`);

  const local = createECDH('prime256v1');
  if (fixed.privateKey) local.setPrivateKey(fixed.privateKey);
  else local.generateKeys();
  const localPublic = local.getPublicKey();
  let shared: Buffer;
  try {
    shared = local.computeSecret(p256dh);
  } catch {
    throw new Error('Invalid subscription p256dh: not a point on P-256.');
  }

  // RFC 8291 Section 3.3 and 3.4: combine the shared secret with the auth secret, then derive key and nonce.
  const keyInfo = Buffer.concat([Buffer.from('WebPush: info\0'), p256dh, localPublic]);
  const ikm = Buffer.from(hkdfSync('sha256', shared, auth, keyInfo, 32));
  const cek = Buffer.from(hkdfSync('sha256', ikm, fixed.salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(hkdfSync('sha256', ikm, fixed.salt, Buffer.from('Content-Encoding: nonce\0'), 12));

  const cipher = createCipheriv('aes-128-gcm', cek, nonce);
  const record = Buffer.concat([
    cipher.update(Buffer.concat([plain, Buffer.from([2])])),
    cipher.final(),
    cipher.getAuthTag(),
  ]);

  const header = Buffer.alloc(21);
  fixed.salt.copy(header, 0);
  header.writeUInt32BE(RECORD_SIZE, 16);
  header[20] = localPublic.length;
  return Buffer.concat([header, localPublic, record]);
}
