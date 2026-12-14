import { encryptPayload } from './encrypt.ts';
import { buildVapidHeader, endpointOrigin, type VapidKeys } from './vapid.ts';

export interface PushSubscriptionKeys {
  endpoint: string;
  /** The subscription's `keys.p256dh`, base64url. */
  p256dh: string;
  /** The subscription's `keys.auth`, base64url. */
  auth: string;
}

export interface PushResult {
  ok: boolean;
  status: number;
  /** 404 or 410: the subscription is gone and should be deleted. */
  expired: boolean;
  /** The push service's short reason on a failure (Apple: BadJwtToken), printable, at most 120 characters. */
  reason?: string;
}

/** A push service answers in seconds; an endpoint that never answers must not hold the caller. */
const SEND_TIMEOUT_MS = 30_000;
/** The most of a failure body read for its reason; the rest is cancelled. */
const REASON_READ_BYTES = 4096;

/** Encrypts `payload` (a string or Buffer is sent as is, an object is sent as JSON) for one subscription and POSTs it with a VAPID header. */
export async function sendWebPush(
  subscription: PushSubscriptionKeys,
  payload: string | Buffer | object,
  vapid: VapidKeys & { subject: string },
  fetchFn: typeof fetch = fetch,
): Promise<PushResult> {
  endpointOrigin(subscription.endpoint);
  const authorization = buildVapidHeader(subscription.endpoint, vapid, vapid.subject);
  const body = encryptPayload(
    typeof payload === 'string' || Buffer.isBuffer(payload) ? payload : JSON.stringify(payload),
    Buffer.from(subscription.p256dh, 'base64url'),
    Buffer.from(subscription.auth, 'base64url'),
  );
  const res = await fetchFn(subscription.endpoint, {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    headers: {
      TTL: '86400',
      Urgency: 'normal',
      Authorization: authorization,
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      'Content-Length': String(body.length),
    },
    body: new Uint8Array(body),
  });
  const expired = res.status === 404 || res.status === 410;
  if (res.ok) return { ok: true, status: res.status, expired };
  const reason = await failureReason(res);
  return reason === undefined
    ? { ok: false, status: res.status, expired }
    : { ok: false, status: res.status, expired, reason };
}

/** The push service's reason, short and printable; never the request. */
async function failureReason(res: Response): Promise<string | undefined> {
  let text: string;
  try {
    text = (await readStart(res, REASON_READ_BYTES)).trim();
  } catch {
    return undefined;
  }
  if (!text) return undefined;
  try {
    const parsed = JSON.parse(text) as { reason?: unknown; error?: unknown };
    const r = parsed.reason ?? parsed.error;
    if (typeof r === 'string') text = r;
  } catch {
    // not JSON: use the text
  }
  return text.replace(/[^\x20-\x7e]/g, ' ').slice(0, 120);
}

/** The first `max` bytes of the body as text; the rest is never read. */
async function readStart(res: Response, max: number): Promise<string> {
  if (!res.body) return '';
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (size < max) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.length;
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  return Buffer.concat(chunks).subarray(0, max).toString('utf8');
}
