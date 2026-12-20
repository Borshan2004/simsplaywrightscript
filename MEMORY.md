# Project Memory Bank

## App & Environment Quirks

- App Name: NSU SIMS (`sims-e2e`)
- Base URL: `http://10.102.11.101:8080/simsnew/common/login`
- Test ID Attribute: `id` default (`TEST_ID_ATTRIBUTE=id` or `data-testid` in `.env`; live login page has `id="userName"` and 0 `data-testid` attributes)
- Session Model: Single active session assumed by default (`WORKERS=1`, `PARALLEL_EXECUTION=false`)
- Auth Storage States: `playwright/.auth/user.json`

## Key Architecture Decisions & Gotchas

- `BASE_URL` points to `/simsnew/common/login`; `config/routes.ts` strips `/common/login` in `getAppRootUrl()` so all relative route paths (e.g., `common/registrarDashboard`, `students`, `grades/addgrade`) resolve cleanly under `/simsnew/`.
- Live login with `test7` redirects to `/simsnew/common/registrarDashboard`; login password input (`name="userPassword"`) and submit button (`type="submit"`) currently lack `id` and `data-testid` attributes.

## Current Focus

- Reconfigured template for NSU SIMS (`sims-e2e`) with live-discovered routes in `config/routes.ts`.

## Next Steps

1. Run `playwright-planner` against SIMS screens to audit missing `id` / `data-testid` attributes and generate feature specs in `specs/`.
2. Update `src/pages/LoginPage.ts` and `src/pages/DashboardPage.ts` once stable test IDs are added to the SIMS app.
