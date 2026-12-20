# Project Memory Bank

## App & Environment Quirks

- App Name: NSU RDS Advising
- Base URL: `http://10.102.11.101:9999/rds_advising/`
- Test ID Attribute: `data-testid` default (`TEST_ID_ATTRIBUTE=data-testid` or `id` in `.env`, pending live DOM audit)
- Session Model: Single active session assumed by default (`WORKERS=1`, `PARALLEL_EXECUTION=false`)
- Auth Storage States: `playwright/.auth/user.json`

## Key Architecture Decisions & Gotchas

- Subpath `BASE_URL` (`/rds_advising/`): `config/routes.ts` uses relative route paths (no leading `/`) and `resolveRoute()` resolves against `env.BASE_URL` so navigations stay inside `/rds_advising/`.
- Live DOM inspection blocked initially because Chrome remote debugging (`DevToolsActivePort`) was disabled; placeholder test IDs are documented in `specs/01-login.md`.

## Current Focus

- Initial enterprise Playwright + Antigravity framework built for `http://10.102.11.101:9999/rds_advising/`.

## Next Steps

1. Enable Chrome remote debugging (`chrome://inspect/#remote-debugging`), copy `.env.example` to `.env`, and run `playwright-planner` against `http://10.102.11.101:9999/rds_advising/` to audit real `data-testid` / `id` attributes and routes.
2. Update `config/routes.ts`, `src/pages/LoginPage.ts`, `src/pages/DashboardPage.ts`, and `src/components/*.ts` with verified IDs, then run `npm run test:smoke`.
