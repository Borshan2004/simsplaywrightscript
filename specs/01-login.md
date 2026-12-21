# Feature Spec: 01 — SIMS Login & Session Initialization

- **Target URL**: `http://10.102.11.101:8080/simsnew/common/login`
- **Route Key**: `ROUTES.login` (`common/login` via `resolveRoute(ROUTES.login)`)
- **Primary POM**: `src/pages/LoginPage.ts`
- **Target Spec**: `tests/e2e/auth/login.spec.ts`
- **Auth Setup**: `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/common/login` (`SIMS Login`).
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).
- SIMS enforces a **single active PHP session (`PHPSESSID`) per user**: logging in as `env.USER_EMAIL` in `tests/e2e/auth/login.spec.ts` invalidates any prior `PHPSESSID` in `playwright/.auth/user.json`, so that test must re-save `storageState` to `authStoragePath`.

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                | Component / POM   | Audited `id` / Expected Key | Status                                                       |
| ---------------------- | ----------------- | --------------------------- | ------------------------------------------------------------ |
| Username / ID input    | `LoginPage`       | `userName`                  | Verified on live DOM                                         |
| Password input         | `LoginPage`       | `name="userPassword"`       | Missing `id` / `data-testid` (temporary `name` fallback)     |
| Login submit button    | `LoginPage`       | `type="submit"`             | Missing `id` / `data-testid` (temporary `type` fallback)     |
| Login error banner     | `LoginPage`       | `login-error-banner`        | **Missing `id` / `data-testid`** on `div.alert.alert-danger` |
| Session takeover modal | `ModalComponent`  | `session-takeover-modal`    | Not rendered (SIMS silently replaces prior session)          |
| Dashboard nav menu     | `DashboardPage`   | `navmenu`                   | Verified on live DOM (`/simsnew/common/registrarDashboard`)  |
| Navbar root            | `NavbarComponent` | `navbar`                    | Verified on live DOM                                         |

## Missing Test-IDs Flagged for Frontend Addition

1. **Login error banner (`<div class="alert alert-danger"><strong>Please enter correct user name and password</strong></div>`)**: Missing `id` and `data-testid` (`login-error-banner` expected by `LoginPage.errorBanner`). The invalid-credentials banner assertion test in `tests/e2e/auth/login.spec.ts` is marked `test.fixme` until this attribute is added.
2. **Password input (`input[name="userPassword"]`)** and **Submit button (`input[type="submit"]`)**: Missing `id` and `data-testid`.

## Numbered Test Scenarios

1. **Valid User Login (`@smoke @auth`)**
   - Navigate unauthenticated to `ROUTES.login`.
   - Enter `env.USER_EMAIL` and `env.USER_PASSWORD` and submit.
   - Assert `dashboardPage.welcomeHeading` (`navmenu`) is visible and URL matches `/registrarDashboard/`.
   - Persist updated `storageState` to `authStoragePath` so subsequent `e2e` tests inherit the active session.

2. **Invalid Credentials Rejected (`@regression @auth`, `test.fixme`)**
   - Navigate unauthenticated to `ROUTES.login`.
   - Generate unique synthetic credentials via `buildTestUser()`.
   - Submit credentials and assert `loginPage.errorBanner` becomes visible (blocked on missing `id` / `data-testid` on `div.alert.alert-danger`).

3. **Portal Reachability Smoke (`@smoke @api`)**
   - Send GET request to `ROUTES.home` (`http://10.102.11.101:8080/simsnew/`).
   - Assert HTTP status `< 400` and `response.ok === true`.
