# Area notes

## Packages

- One package per domain under `packages/<name>/`, published as `@voidbrain/<name>`. A package enters Blocks only when two or more projects import its code (🚦 Coordinator `docs/DOMAINS.md`, "The blocks criterion"); a project never keeps a private copy of it.
- A package holds the shared half only. For `@voidbrain/web-push`: VAPID keys and header, the subject check, RFC 8291 encryption, the POST and its result. Subscriptions, key storage, payloads, retries and each project's default subject stay in the consumer (Grover `docs/decisions/web-push-shared-code.md`).
- Node built-ins only (`node:crypto`, `fetch`); a runtime dependency needs a record and the owner's decision.
- `src/index.ts` is the public API; anything not exported there is internal and may change. Tests may import internal modules (for example a deterministic encryption entry point that takes a fixed salt and key for the RFC 8291 test vector).
- Inputs from outside (subscription keys, subject, endpoint) are checked and refused with an `Error` that names the field and never echoes key material or the endpoint's token.
- Consumers: 𖣂 NERV and Grover (`@voidbrain/web-push`). They pin an exact version and take updates as Dependabot PRs.

## Releases

- `.github/workflows/release.yml` runs only on a pushed tag `<name>@x.y.z` (for example `web-push@0.1.0`). It checks the tag is on `main` and equals `packages/<name>/package.json`'s version and a `## x.y.z` entry in its `CHANGELOG.md`, runs the CI workflow on the tagged commit, builds and packs without publish rights, then the `publish` job (environment `npm`, the only job with `id-token: write`) publishes the packed tarball with provenance. It checks out no code and runs no package script while it holds the OIDC token.
- Publishing uses npm trusted publishing (OIDC, as 🧱 Bricks does; F-001-T07): npm trusts `release.yml` and the `npm` environment, set by the owner on npmjs.com for `@voidbrain/web-push`. No npm token is stored; renaming the workflow file or the environment breaks publishing until that setting changes too. The first version was published with the `NPM_TOKEN` secret (F-001-T05), which the owner deletes after the first OIDC release.
- The agent prepares the version bump and changelog in a PR; the owner pushes the tag. The first publish of every package needs the owner's OK in chat.
