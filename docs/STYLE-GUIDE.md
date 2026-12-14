# Writing style

Blocks has no UI and no colour tokens. Its text is error messages, README and API comments.

- Plain English, short sentences. An error names the field and what is accepted, for example `Invalid VAPID subject: an https URL or mailto:name@domain.tld with a real domain (not .local or localhost).`
- An error never contains key material, an auth secret, a payload or a push endpoint's path: they are secrets or personal data.
- README examples use invented values (`https://push.example.com/...`, `mailto:owner@example.org`).
