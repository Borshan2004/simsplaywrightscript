# Feature Spec: 06 — Admitted Student List

- **Target URL**: `http://10.102.11.101:8080/simsnew/common/studentlist`
- **Route Key**: `ROUTES.admittedStudents` (`common/studentlist` via `resolveRoute(ROUTES.admittedStudents)`)
- **Primary POM**: `src/pages/AdmittedStudentsPage.ts`
- **Target Spec**: `tests/e2e/students/admitted-students.spec.ts`
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/common/studentlist` (`Admitted Student List | SIMS`) using cached `playwright/.auth/user.json`.
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).
- Total unique `id` attributes on page: **7** (no duplicates).

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                 | POM / Component        | `id` Attribute Value | Notes                                                        | Status               |
| ----------------------- | ---------------------- | -------------------- | ------------------------------------------------------------ | -------------------- |
| Semester / Offer select | `AdmittedStudentsPage` | `offerid`            | 107 options (`0` = `Select one`, `271` = `Spring 2027`, ...) | Verified on live DOM |
| Program select          | `AdmittedStudentsPage` | `prog`               | 53 options (`""` = `--`, plus 52 degree programs)            | Verified on live DOM |

## Missing Test-IDs Flagged for Frontend Addition

1. **`Download Excel File` button** (`<input type="button" value=" Download Excel File " onclick="downloadexcel()">`): Missing `id` and `data-testid`.
2. **Results table** (`<table class="table table-bordered table-striped">`): Missing `id` and `data-testid`.
3. **Page heading `<h3>Admitted Student List</h3>`**: Missing `id` and `data-testid`.

## Numbered Test Scenarios

1. **Admitted Student List Loads Authenticated (`@smoke @students @admitted-students`)**
   - Navigate with cached `storageState` to `ROUTES.admittedStudents`.
   - Assert `offerid`, `prog`, `downloadExcelButton`, and `resultsTable` are visible.

2. **Select Every Semester Option One by One (`@regression @students @admitted-students`)**
   - Navigate to `ROUTES.admittedStudents`.
   - Read all option values from `offerid` and select each one sequentially, asserting `offerid` reflects each selected value.

3. **Select Every Program Option One by One (`@regression @students @admitted-students`)**
   - Navigate to `ROUTES.admittedStudents`.
   - Read all option values from `prog` and select each one sequentially, asserting `prog` reflects each selected value.
