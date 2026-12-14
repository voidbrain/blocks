import { createPrivateKey, generateKeyPairSync, sign } from 'node:crypto';
import { validateVapidSubject } from './subject.ts';

export interface VapidKeys {
  /** Raw uncompressed P-256 public key (65 bytes), base64url: the browser's `applicationServerKey`. */
  publicKey: string;
  /** PKCS#8 PEM private key. */
  privateKey: string;
}

/** RFC 8292 Section 2: the token's `exp` must be no more than 24 hours ahead. */
const MAX_EXP_SECONDS = 24 * 3600;

export function generateVapidKeys(): VapidKeys {
  const { publicKey, privateKey } = generateKeyPairSync('ec', {
    namedCurve: 'prime256v1',
    publicKeyEncoding: { type: 'spki', format: 'der' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });
  return { publicKey: publicKey.subarray(-65).toString('base64url'), privateKey };
}

/** The `Authorization` header value for a push to `endpoint`: `vapid t=<ES256 JWT>, k=<public key>` (RFC 8292). */
export function buildVapidHeader(endpoint: string, keys: VapidKeys, subject: string, expSeconds = 12 * 3600): string {
  validateVapidSubject(subject);
  if (!Number.isInteger(expSeconds) || expSeconds < 1 || expSeconds > MAX_EXP_SECONDS)
    throw new Error(`Invalid expSeconds: a whole number from 1 to ${MAX_EXP_SECONDS}.`);
  const origin = endpointOrigin(endpoint);
  const header = Buffer.from(JSON.stringify({ alg: 'ES256', typ: 'JWT' })).toString('base64url');
  const exp = Math.floor(Date.now() / 1000) + expSeconds;
  const claims = Buffer.from(JSON.stringify({ aud: origin, exp, sub: subject })).toString('base64url');
  const unsigned = `${header}.${claims}`;
  const signature = sign('sha256', Buffer.from(unsigned), {
    key: createPrivateKey(keys.privateKey),
    dsaEncoding: 'ieee-p1363',
  }).toString('base64url');
  return `vapid t=${unsigned}.${signature}, k=${keys.publicKey}`;
}

/**
 * The endpoint's origin, the token's audience: https, or plain http on loopback (tests, local relays). The error never
 * repeats the endpoint: its path is a secret. Which hosts may be reached (no private addresses, ideally known push
 * services only) is the consumer's check: the endpoint comes from the subscriber.
 */
export function endpointOrigin(endpoint: string): string {
  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    throw new Error('Invalid push endpoint: not a URL.');
  }
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback))
    throw new Error('Invalid push endpoint: an https URL is expected (plain http on loopback only).');
  return url.origin;
}
