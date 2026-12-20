# Feature Spec: 01 — RDS Advising Login & Session Initialization

- **Target URL**: `http://10.102.11.101:9999/rds_advising/`
- **Route Key**: `ROUTES.login` (`./` relative to `BASE_URL`)
- **Primary POM**: `src/pages/LoginPage.ts`
- **Target Spec**: `tests/e2e/auth/login.spec.ts`
- **Auth Setup**: `tests/setup/auth.setup.ts`

## Audit Status (Pending Live DOM Verification)

> **FLAGGED — Live Test-ID Audit Required Before Running E2E:**
> Chrome remote debugging (`DevToolsActivePort`) was unavailable during initial scaffold generation, so live DOM attributes on `http://10.102.11.101:9999/rds_advising/` could not yet be inspected.
> Do NOT invent UI text or CSS selectors. Before executing `tests/e2e/auth/login.spec.ts`:
>
> 1. Enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) or run `playwright-planner` on `http://10.102.11.101:9999/rds_advising/`.
> 2. Verify whether the app uses `data-testid` or existing HTML `id` attributes (`TEST_ID_ATTRIBUTE=data-testid` vs `id` in `.env`).
> 3. Replace any placeholder IDs below with the exact audited attributes in `src/pages/LoginPage.ts`, `src/pages/DashboardPage.ts`, and `src/components/*.ts`.

## Expected Test-ID Contract (To Audit Against Live DOM)

| Element                   | Component / POM   | Expected `getByTestId` Key                     | Status             |
| ------------------------- | ----------------- | ---------------------------------------------- | ------------------ |
| Username / ID input       | `LoginPage`       | `login-username-input`                         | Pending live audit |
| Password input            | `LoginPage`       | `login-password-input`                         | Pending live audit |
| Login submit button       | `LoginPage`       | `login-submit-btn`                             | Pending live audit |
| Login error banner        | `LoginPage`       | `login-error-banner`                           | Pending live audit |
| Session takeover modal    | `ModalComponent`  | `session-takeover-modal` / `modal-confirm-btn` | Pending live audit |
| Dashboard welcome heading | `DashboardPage`   | `dashboard-welcome-heading`                    | Pending live audit |
| Navbar logout control     | `NavbarComponent` | `navbar-logout-btn`                            | Pending live audit |

## Numbered Test Scenarios

1. **Valid User Login (`@smoke @auth`)**
   - Navigate unauthenticated to `ROUTES.login`.
   - Enter `env.USER_EMAIL` and `env.USER_PASSWORD` and submit.
   - Confirm session-takeover modal if presented.
   - Assert `dashboardPage.welcomeHeading` becomes visible.

2. **Invalid Credentials Rejected (`@regression @auth`)**
   - Navigate unauthenticated to `ROUTES.login`.
   - Generate unique synthetic credentials via `buildTestUser()`.
   - Submit credentials and assert `loginPage.errorBanner` becomes visible.

3. **Portal Reachability Smoke (`@smoke @api`)**
   - Send GET request to `ROUTES.home` (`http://10.102.11.101:9999/rds_advising/`).
   - Assert HTTP status `< 400` and `response.ok === true`.
