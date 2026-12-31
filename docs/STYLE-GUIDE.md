# Writing style

Blocks has no UI and no colour tokens. Its text is error messages, README and API comments.

- Plain English, short sentences. An error names the field and what is accepted, for example `Invalid VAPID subject: an https URL or mailto:name@domain.tld with a real domain (not .local or localhost).`
- An error never contains key material, an auth secret, a payload or a push endpoint's path: they are secrets or personal data.
- README examples use invented values (`https://push.example.com/...`, `mailto:owner@example.org`).

## Errors in code

- A program says what it could not do. Never catch an error and drop it: answer it (show it, return it, throw it on) or leave a comment beside it that says why nothing is done. `check:rules` refuses a new one in JavaScript and TypeScript and counts those that stand; the list only gets shorter.
- A list that was cut says so, with the number that is left ("… and 5 more"): a part is never shown as the whole. Cut with `cut` and `cutLine` from `tools/cut-lists.mjs`, and point `cutListProblems` at each of the project's own lists in a test.
