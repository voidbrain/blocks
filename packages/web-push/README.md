# @voidbrain/web-push

The Web Push protocol for Node 24, with no dependencies: VAPID keys and header (RFC 8292), the subject check, `aes128gcm` payload encryption (RFC 8291), the POST and its result. Storage of keys and subscriptions, payloads and retries stay in your project.

```bash
npm install --save-exact @voidbrain/web-push
```

```ts
import { generateVapidKeys, sendWebPush } from '@voidbrain/web-push';

const vapid = { ...generateVapidKeys(), subject: 'mailto:owner@example.org' }; // store the keys; publicKey goes to the browser
const res = await sendWebPush(
  { endpoint: 'https://push.example.com/send/abc', p256dh: '<from the subscription>', auth: '<from the subscription>' },
  { title: 'Hello' },
  vapid,
);
if (res.expired) {
  // 404 or 410: delete the subscription
} else if (!res.ok) {
  console.error(res.status, res.reason); // for example 403 BadJwtToken
}
```

| Function | What it does |
|---|---|
| `generateVapidKeys()` | A P-256 key pair: `publicKey` raw, base64url (for `applicationServerKey`); `privateKey` PKCS#8 PEM |
| `validateVapidSubject(value)` | Returns the subject when it is an https URL or `mailto:` with a real domain; throws otherwise. Apple refuses `.local` and `localhost` (403 BadJwtToken) |
| `buildVapidHeader(endpoint, keys, subject, expSeconds = 43200)` | The `Authorization: vapid t=…, k=…` value for the endpoint's origin; `expSeconds` 1 to 86400 |
| `encryptPayload(payload, p256dh, auth)` | The `aes128gcm` body for one subscription; payload at most 3993 bytes |
| `sendWebPush(subscription, payload, vapid, fetchFn = fetch)` | Encrypts (an object as JSON, a string or Buffer as is) and POSTs (TTL 24 h, urgency normal, 30 s timeout, no redirects); resolves `{ ok, status, expired, reason? }`: `expired` on 404 or 410, `reason` is the push service's short reason |

Errors name the field at fault and never include keys, secrets or the endpoint.

The endpoint comes from the browser, so treat it as untrusted: the package requires https (plain http only on loopback, for tests) and follows no redirects, but which hosts your server may reach is your check. Accept only known push services, or at least refuse private and link-local addresses, before you store a subscription.
