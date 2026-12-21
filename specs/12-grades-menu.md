# Feature Spec: 12 — Grades Menu Suite (All 4 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Grades/` (one `.spec.ts` file per Grades menu item)
- **Security Gate**: Navigating to any of the 4 Grades routes with the standard authenticated session redirects to `/common/superpassword` ("This is a very Secured Section. You need..."). No superpassword credential is configured in `.env` (`ADMIN_PASSWORD` is unset, and `USER_PASSWORD` redirects to `/common/registrarDashboard`), so the inner grade-entry/edit screens are blocked on superpassword access.

## Audited Grades Menu Screens

| #   | Menu Item       | Route Key        | Spec File                 | POM Class            | Verified `id`s (`getByTestId`)                                | Missing IDs                                                                          |
| --- | --------------- | ---------------- | ------------------------- | -------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1   | Enter New Grade | `enterGrade`     | `enter-grade.spec.ts`     | `EnterGradePage`     | `main-container`, `userPassword` (on `/common/superpassword`) | 2 controls (`frm` form, `Verify` submit button); inner screen gated by superpassword |
| 2   | Edit Grade      | `editGrade`      | `edit-grade.spec.ts`      | `EditGradePage`      | `main-container`, `userPassword` (on `/common/superpassword`) | 2 controls (`frm` form, `Verify` submit button); inner screen gated by superpassword |
| 3   | Grade Sheets    | `gradeSheets`    | `grade-sheets.spec.ts`    | `GradeSheetsPage`    | `main-container`, `userPassword` (on `/common/superpassword`) | 2 controls (`frm` form, `Verify` submit button); inner screen gated by superpassword |
| 4   | Transcript Edit | `transcriptEdit` | `transcript-edit.spec.ts` | `TranscriptEditPage` | `main-container`, `userPassword` (on `/common/superpassword`) | 2 controls (`frm` form, `Verify` submit button); inner screen gated by superpassword |

## Missing Test-IDs Flagged for Frontend Addition

1. `/common/superpassword`: `form[name="frm"]` lacks `id` / `data-testid`.
2. `/common/superpassword`: `input[type="submit"][value=" Verify "]` lacks `id` / `data-testid`.
3. Inner Grades screens (`grades/addgrade`, `grades/editgradehome`, `grades/gradesheethome`, `grades/transcriptedithome`): require superpassword unlock before DOM audit can be completed.

## Numbered Test Scenarios

1. `@smoke` — Navigate to each Grades route (`enterGrade`, `editGrade`, `gradeSheets`, `transcriptEdit`) with cached session; verify redirect to `/common/superpassword` and visibility of `#main-container` and `#userPassword`.
2. `@regression` (`test.fixme`) — Unlock superpassword gate and perform Enter New Grade / Edit Grade / Grade Sheets / Transcript Edit workflows (blocked on missing superpassword credential in `.env` and missing `id` on Verify submit button).
