# Contributing to ravimail (Node SDK)

Thanks for taking the time to contribute! This SDK is the Node.js/TypeScript port
of [`ravimail-php`](https://github.com/ravisystems/ravimail-php) — we keep the
two libraries feature-symmetric so cross-language teams have parity.

## Quick start

```bash
git clone https://github.com/ravisystems/ravimail-node
cd ravimail-node
npm install
npm run build
npm test
```

You need **Node 18+**.

## What we welcome

- **Bug reports** — open an issue with the request, the response code, what you
  expected, and a minimal reproducer (TypeScript snippet).
- **API coverage** — new endpoints get added to the API regularly. PRs that add
  a method to the matching `src/resources/*.ts` class are most welcome.
- **Better types** — if you can narrow a `Record<string, unknown>` into a
  concrete interface for a specific payload, go for it.
- **Examples** — anything in `examples/` that shows a real-world flow.

## What we don't want

- **Heavy dependencies.** This SDK has **zero** runtime deps. We use native
  `fetch` and `node:crypto`. Don't add `axios`, `node-fetch`, or wrappers.
- **CommonJS support.** Pure ESM. Sorry not sorry — it's 2026.
- **Breaking changes to the public surface without a major version bump.**

## Style

- 2-space indentation.
- TypeScript strict mode (`noUncheckedIndexedAccess`, `noImplicitAny`).
- One file per resource. Resources extend `Resource` and expose one method per
  endpoint. No magic — no Proxies, no `arguments` introspection.
- Errors thrown must be one of the four exported classes (`ApiError`,
  `AuthenticationError`, `ValidationError`, `RateLimitError`).

## Submitting a PR

1. Fork → branch → commit → push → PR against `main`.
2. Run `npm run build && npm test` and make sure both are green.
3. PR description should include: what changed, why, and a snippet showing the
   new public API in use.

## Releasing (maintainers)

1. Bump `version` in `package.json` and `VERSION` in `src/client.ts` (and the
   User-Agent header).
2. Update `CHANGELOG.md`.
3. `git tag vX.Y.Z && git push --tags`.
4. `npm publish` (will run `prepublishOnly` build+test).

## Code of conduct

Be respectful. Report incidents to `dev@ravimail.com.br`.
