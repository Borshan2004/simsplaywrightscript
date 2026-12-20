---
trigger: glob
globs: "src/api/**, src/fixtures/**, config/**, tests/setup/**"
description: "Zod env validation, subpath-safe routes, storageState probe, modular fixtures, and API clients."
---

# Auth, API & Config Rules

- `config/env.ts` MUST validate all environment variables with Zod and fail fast with clear error messages; never commit `.env` or real credentials.
- `config/routes.ts` is the Single Source of Truth for relative subpath-safe routes under `http://10.102.11.101:9999/rds_advising/`. Never prefix routes with `/` if they must stay under `/rds_advising/`.
- `tests/setup/auth.setup.ts` MUST check `storageState` freshness (`isStorageStateFresh`) and probe a protected route before skipping login, handle session-takeover modals, and write `playwright/.auth/<role>.json`.
- `src/fixtures/index.ts` MUST combine modular fixtures (`auth.fixture.ts`, `pages.fixture.ts`, `api.fixture.ts`) via `mergeTests`.
- Prefer fast typed API clients in `src/api/` (`ApiClient`) for test-data setup/teardown and health probes instead of slow UI setup.
