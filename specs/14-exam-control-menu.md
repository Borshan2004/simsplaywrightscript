# Feature Spec: 14 — Exam Control Menu Suite (All 7 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Exam Control/` (one `.spec.ts` file per Exam Control menu item)

## Audited Exam Control Menu Screens

| #   | Menu Item                         | Route Key                  | Spec File                            | POM Class                      | Verified `id`s (`getByTestId`)                                                                                  | Missing IDs                                                                                                                                                     |
| --- | --------------------------------- | -------------------------- | ------------------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Print Certificate                 | `printCertificate`         | `print-certificate.spec.ts`          | `PrintCertificatePage`         | `main-container`, `studentid`, `degreeName`, `convocation`, `certificateType`, `serial_tr`, `certificateSerial` | `form`, `input[type="submit"][value="Submit"]`                                                                                                                  |
| 2   | Cancel Printed Certificate        | `cancelPrintedCertificate` | `cancel-printed-certificate.spec.ts` | `CancelPrintedCertificatePage` | `main-container`, `type`                                                                                        | `form`, `input[name="certificateSerial"]`, `input[type="submit"][value="View"]`                                                                                 |
| 3   | Degree Applicant (Deviation Only) | `degreeApplicant`          | `degree-applicant.spec.ts`           | `DegreeApplicantPage`          | `main-container`                                                                                                | `form`, `select[name="meetingNumber"]`, `input[name="studentNumber"]`, `select[name="decision"]`, `input[name="comments"]`, `input[type="submit"][value="Add"]` |
| 4   | Graduate Approval                 | `graduateApproval`         | `graduate-approval.spec.ts`          | `GraduateApprovalPage`         | `main-container`                                                                                                | `form`, `select[name="convocation"]`, `input[type="submit"][value="Submit"]`                                                                                    |
| 5   | Convocation Meeting Setup         | `convocationMeetingSetup`  | `convocation-meeting-setup.spec.ts`  | `ConvocationMeetingSetupPage`  | `main-container` _(redirects to `/common/registrarDashboard` for `test7`)_                                      | Target screen controls unavailable due to role/server redirect                                                                                                  |
| 6   | Convocation Settings              | `convocationSettings`      | `convocation-settings.spec.ts`       | `ConvocationSettingsPage`      | `main-container` _(redirects to `/common/registrarDashboard` for `test7`)_                                      | Target screen controls unavailable due to role/server redirect                                                                                                  |
| 7   | Convocation Year                  | `convocationYear`          | `convocation-year.spec.ts`           | `ConvocationYearPage`          | `main-container` _(redirects to `/common/registrarDashboard` for `test7`)_                                      | Target screen controls unavailable due to role/server redirect                                                                                                  |

## Missing Test-IDs Flagged for Frontend Addition

1. `/certificate/index`: `form` and `input[type="submit"]` lack `id` / `data-testid`.
2. `/certificate/cancelCertificate` (`/certificate/cancelCertificateView`): `form`, `input[name="certificateSerial"]`, and `input[type="submit"]` lack `id` / `data-testid`.
3. `/convocation/index`: `form`, `select[name="meetingNumber"]`, `input[name="studentNumber"]`, `select[name="decision"]`, `input[name="comments"]`, and `input[type="submit"]` lack `id` / `data-testid`.
4. `/convocation/degreeApplicationLanding`: `form`, `select[name="convocation"]`, and `input[type="submit"]` lack `id` / `data-testid`.
5. `/meetingSetting/index`, `/convocationSetting/index`, `/convocationSetting/convocationYear`: Currently redirect to `/common/registrarDashboard` for the `test7` user session.

## Numbered Test Scenarios

1. `@smoke` — Navigate to each Exam Control route with cached session; verify expected URL (or dashboard redirect where restricted) and visibility of `#main-container` plus verified form field `id`s where present.
2. `@regression` (`test.fixme`) — Submit/manage each Exam Control workflow (blocked on missing `id` / `data-testid` attributes on form submit buttons and un-ID'd inputs/selects, or role/server redirect).
