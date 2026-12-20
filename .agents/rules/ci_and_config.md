---
trigger: glob
globs: 'playwright.config.ts, package.json, .github/**'
description: 'Playwright config, testIdAttribute, failure retention, workers policy, and CI gates.'
---

# CI & Playwright Configuration Rules

- `playwright.config.ts` MUST bind `testIdAttribute: env.TEST_ID_ATTRIBUTE` (`'data-testid'` or `'id'`) and `baseURL: env.BASE_URL`.
- Retain debugging artifacts on failure only: `trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`.
- Respect session concurrency policy via `env.WORKERS` and `env.PARALLEL_EXECUTION` (`workers: 1` for single-session apps).
- Keep project dependency chain intact (`setup` -> `e2e` with `storageState`, plus independent `api` project).
- Never use `"type": "module"` in `package.json` unless TypeScript `NodeNext` extension rules are updated consistently.
- CI workflows MUST run `npm run typecheck` and `npm run lint` before executing Playwright suites.
