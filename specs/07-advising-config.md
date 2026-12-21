# Feature Spec: 07 — Advising Configuration

- **Target URL**: `http://10.102.11.101:8080/simsnew/control/config`
- **Route Key**: `ROUTES.advisingConfig` (`control/config` via `resolveRoute(ROUTES.advisingConfig)`)
- **Primary POM**: `src/pages/AdvisingConfigPage.ts`
- **Target Spec**: `tests/e2e/Advising/advising-config.spec.ts`
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/control/config` (`Advising Configuration | SIMS`) using cached `playwright/.auth/user.json`.
- Also inspected `Advising` -> `Advising Configuration` navigation link on `http://10.102.11.101:8080/simsnew/common/registrarDashboard`.
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is configured).
- Form element: `<form id="frmConfig" name="frmConfig" action="http://10.102.11.101:8080/simsnew/control/saveconfig/" method="POST">`.
- The form renders **3 configuration blocks** (`[1]`, `[2]`, `[3]`), each containing:
  - `department[i]` (`<select>`, 23 options: `--Choose--`, `ACT`, `ARC`, `BBA`, `BBT`, ..., `ALL`)
  - `currentSemester[i]` (`<select>`, 107 options: `0` = `Select one`, `271` = `Spring 2027`, `263` = `Fall 2026`, `262` = `Summer 2026`, ...)
  - `nextSemester[i]` (`<select>`, 107 options)
  - `prevSemester[i]` (`<select>`, 107 options)
  - `studentAdvising[i]` (`<input type="radio">`, values `On` / `Off`)
  - `facultyAdvising[i]` (`<input type="radio">`, values `On` / `Off`)
  - `finalGradeSubmission[i]` (`<input type="radio">`, values `On` / `Off`)
  - `facultyEvaluation[i]` (`<input type="radio">`, values `On` / `Off`)
  - `advisingMessage[i]` (`<textarea>`)
- Submit button: `<input type="submit" value=" Save ">` (no `id`, no `name`, no `data-testid`).

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                     | POM / Component      | `id` Attribute Value | Status               |
| --------------------------- | -------------------- | -------------------- | -------------------- |
| Navbar container            | `NavbarComponent`    | `navbar`             | Verified on live DOM |
| Advising Configuration form | `AdvisingConfigPage` | `frmConfig`          | Verified on live DOM |

## Missing Test-IDs Flagged for Frontend Addition

Under the Strict Locator Law (`getByTestId` only; no CSS, XPath, text, role, or `name` attribute selectors), the following elements lack `id` / `data-testid` attributes and must be instrumented before full fill-and-save E2E automation can run:

1. **Navbar Advising Menu & Link**:
   - `Advising` menu item (`<a class="sf-with-ul">`) — missing `id` / `data-testid` (e.g., `nav-advising`).
   - `Advising Configuration` link (`href=".../control/config"`) — missing `id` / `data-testid` (e.g., `nav-advising-config`).
2. **Configuration Block Inputs (for blocks `i = 1, 2, 3`)**:
   - `department[i]` (`<select>`) — missing `id` / `data-testid` (e.g., `department_1`, `department_2`, `department_3`).
   - `currentSemester[i]` (`<select>`) — missing `id` / `data-testid` (e.g., `currentSemester_1`, ...).
   - `nextSemester[i]` (`<select>`) — missing `id` / `data-testid` (e.g., `nextSemester_1`, ...).
   - `prevSemester[i]` (`<select>`) — missing `id` / `data-testid` (e.g., `prevSemester_1`, ...).
   - `studentAdvising[i]` (`On` / `Off` radios) — missing `id` / `data-testid` (e.g., `studentAdvisingOn_1`, `studentAdvisingOff_1`, ...).
   - `facultyAdvising[i]` (`On` / `Off` radios) — missing `id` / `data-testid` (e.g., `facultyAdvisingOn_1`, `facultyAdvisingOff_1`, ...).
   - `finalGradeSubmission[i]` (`On` / `Off` radios) — missing `id` / `data-testid` (e.g., `finalGradeSubmissionOn_1`, `finalGradeSubmissionOff_1`, ...).
   - `facultyEvaluation[i]` (`On` / `Off` radios) — missing `id` / `data-testid` (e.g., `facultyEvaluationOn_1`, `facultyEvaluationOff_1`, ...).
   - `advisingMessage[i]` (`<textarea>`) — missing `id` / `data-testid` (e.g., `advisingMessage_1`, ...).
3. **Save Button**:
   - `<input type="submit" value=" Save ">` — missing `id` / `data-testid` (e.g., `saveConfigButton`).

## Numbered Test Scenarios

1. **Advising Configuration Page Loads Authenticated (`@smoke @advising @advising-config`)**
   - Navigate with cached `storageState` to `ROUTES.advisingConfig` (`control/config`).
   - Assert URL matches `/\/control\/config$/` and `advisingConfigPage.configForm` (`frmConfig`) is visible.

2. **Fill All Advising Configuration Blocks and Save (`@regression @advising @advising-config`)** _(Blocked pending missing `id`/`data-testid` attributes)_
   - Navigate to `ROUTES.advisingConfig`.
   - Select department, current semester, next semester, last semester, toggle radio options (`studentAdvising`, `facultyAdvising`, `finalGradeSubmission`, `facultyEvaluation`), fill `advisingMessage`, and click Save.
   - Assert `POST /control/saveconfig/` succeeds (`status < 400`) and configuration values persist on reload.
