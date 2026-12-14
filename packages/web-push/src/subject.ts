import { isIP } from 'node:net';

const SUBJECT_ERROR =
  'Invalid VAPID subject: an https URL or mailto:name@domain.tld with a real domain (not .local or localhost).';

/**
 * Validates a VAPID subject (RFC 8292 `sub`): an https URL or a mailto with a dotted domain, never .local or localhost.
 * Returns it. Apple refuses a `.local` subject with 403 BadJwtToken (𖣂 NERV B-134).
 */
export function validateVapidSubject(value: unknown): string {
  const fail = (): never => {
    throw new Error(SUBJECT_ERROR);
  };
  if (typeof value !== 'string' || value.length > 256) return fail();
  let host: string;
  if (value.startsWith('https://')) {
    try {
      host = new URL(value).hostname;
    } catch {
      return fail();
    }
  } else {
    const m = /^mailto:[^\s@?]+@([^\s@?]+)$/.exec(value);
    if (!m) return fail();
    host = m[1]!;
  }
  host = host.toLowerCase().replace(/\.$/, '');
  if (
    isIP(host.replace(/^\[|\]$/g, '')) ||
    !host.includes('.') ||
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.localhost')
  )
    return fail();
  return value;
}
