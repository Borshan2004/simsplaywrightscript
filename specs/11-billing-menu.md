# Feature Spec: 11 — Billing Menu Suite (All 5 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Billing/` (one `.spec.ts` file per Billing menu item)

## Audited Billing Menu Screens

| # | Menu Item | Route Key | Spec File | Verified `id`s (`getByTestId`) | Missing IDs |
| --- | --- | --- | --- | --- | --- |
| 1 | View Billing | `viewBilling` | `view-billing.spec.ts` | `frmbill`, `studentID` | 4 controls (`semesterID` select, `View`, `Edit`, `View Details`) |
| 2 | Download Billing | `downloadBilling` | `download-billing.spec.ts` | `frmgrd`, `startdate`, `enddate`, `grade` | 2 controls (`semester` select, `Download Excel` submit) |
| 3 | Financial Aid | `financialAid` | `financial-aid.spec.ts` | `flexiGridOuterDiv`, `flexGrid`, `studentNumber`, `openExtra`, `closeExtra`, `currentStatus`, `studentDepartment`, `entryTerm`, `studentName`, `orderBy`, `sortOrder`, `addSort`, `outerSearchButton`, `remarksWritten` | 14 controls (`andOr*`, modal buttons, row checkboxes, grid pagination) |
| 4 | Financial Aid Report | `financialAidReport` | `financial-aid-report.spec.ts` | `main-container`, `semesterID` | 1 control (`View` button) |
| 5 | Financial Aid Posting | `financialAidPosting` | `financial-aid-posting.spec.ts` | `main-container`, `semester`, `t01_wrapper`, `t01`, `checkAll` | 7 controls (`submit`, table search, `Proceed`, modal `Confirm`/`Cancel`/`OK`/close) |
