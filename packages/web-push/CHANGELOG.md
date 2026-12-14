# Changelog

## 0.1.0

- First release: the Web Push protocol half of 𖣂 NERV's `src/push.ts` (F-001). `generateVapidKeys`, `validateVapidSubject`, `buildVapidHeader`, `encryptPayload` (RFC 8291 `aes128gcm`) and `sendWebPush`.
- Changed from NERV: the VAPID subject is required and checked on every header (no default subject); malformed subscription keys, a payload over 3993 bytes and a token lifetime over 24 hours, a plain-http endpoint off loopback and an IP-literal or trailing-dot subject are refused; a send times out after 30 s, follows no redirects and reads at most 4 KB of a failure body.
