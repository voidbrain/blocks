# 🧊 Blocks

Shared server-side logic for the voidbrain projects: small Node 24 TypeScript packages, one per domain, published on npm as `@voidbrain/<name>`. A package lives here when two or more projects import the same code (🧱 Bricks holds shared UI; Blocks holds shared logic).

| Package | What it does | Consumers |
|---|---|---|
| [`@voidbrain/web-push`](packages/web-push/README.md) | Web Push protocol: VAPID keys and header, subject check, RFC 8291 `aes128gcm` encryption, send and result | 𖣂 NERV, Grover |

## Run it

```bash
npm ci
npm test
npm run build
npm run check:pack
```

## Where things are

```
packages/<name>/       one package: src/ (public API in src/index.ts), test/, CHANGELOG.md, README.md
tools/                 harness tools (copied) and the project's own check-pack.mjs
.github/workflows/     CI on every PR; release.yml publishes a package on a <name>@x.y.z tag
docs/                  backlog sources (docs/work), rules, area notes, audits
```

## Working on it

- [AGENTS.md](AGENTS.md): how to work in this repository (for people and coding agents), with per-area rules in [docs/agents/areas.md](docs/agents/areas.md).
- [Backlog](https://github.com/voidbrain/blocks/blob/backlog-views/docs/BACKLOG.md): current bugs and features, with their status and next action ([rules](docs/BACKLOG-RULES.md)); `npm run work:build` writes it locally.
- [docs/STYLE-GUIDE.md](docs/STYLE-GUIDE.md): how the packages talk (errors and docs).

This project adopts [project-harness](https://github.com/voidbrain/project-harness), at the release named in [.harness.json](.harness.json). Licence: MIT.
