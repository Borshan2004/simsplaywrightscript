# Feature Spec: 02 — Current Students Search & Directory

- **Target URL**: `http://10.102.11.101:8080/simsnew/students`
- **Route Key**: `ROUTES.students` (`students` via `resolveRoute(ROUTES.students)`)
- **Primary POM**: `src/pages/StudentsPage.ts` (to be created in Phase 2)
- **Target Spec**: `tests/e2e/students/students.spec.ts` (to be created in Phase 2)
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/students` (`Current Students | SIMS`) using cached `playwright/.auth/user.json` (`test7`).
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element | POM / Component | `id` Attribute Value | Status |
| --- | --- | --- | --- |
| Student ID input | `StudentsPage` | `studentNumber` | Verified on live DOM |
| Detailed Search button | `StudentsPage` | `openExtra` | Verified on live DOM |
| Close Detailed Search button | `StudentsPage` | `closeExtra` | Verified on live DOM |
| Current Status select | `StudentsPage` | `currentStatus` | Verified on live DOM |
| Department select | `StudentsPage` | `studentDepartment` | Verified on live DOM |
| Entry Term select | `StudentsPage` | `entryTerm` | Verified on live DOM |
| Enrolled Degree select | `StudentsPage` | `degreeEnrolled` | Verified on live DOM |
| Student Name input | `StudentsPage` | `studentName` | Verified on live DOM |
| Total Credit Passed input | `StudentsPage` | `totalCreditPassed` | Verified on live DOM |
| Current CGPA Min input | `StudentsPage` | `currentCGPA` | Verified on live DOM |
| Current CGPA Max input | `StudentsPage` | `currentCGPAMax` | Verified on live DOM |
| Max CGPA input | `StudentsPage` | `maxCGPA` | Verified on live DOM |
| Sort By select | `StudentsPage` | `orderBy` | Verified on live DOM |
| Sort Order select | `StudentsPage` | `sortOrder` | Verified on live DOM |
| Add Sort criterion button (`+`) | `StudentsPage` | `addSort` | Verified on live DOM |
| Search submit button | `StudentsPage` | `outerSearchButton` | Verified on live DOM |
| Results grid outer container | `StudentsPage` | `flexiGridOuterDiv` | Verified on live DOM |
| Results grid table | `TableComponent` | `flexGrid` | Verified on live DOM |

## Missing / Duplicate Test-IDs Flagged for Frontend Addition

1. **Duplicate `id="outerSearchAddButton"`**: Both the wrapper `<div id="outerSearchAddButton" class="linkClass">` and `<input type="button" id="outerSearchAddButton" value="Add Student">` share the same `id`, causing `getByTestId('outerSearchAddButton')` to resolve to 2 elements (strict mode violation). Give the `<input>` a unique `id` / `data-testid` (e.g., `addStudentBtn`).
2. **Page heading `<h3>Current Students</h3>`**: Missing `id` / `data-testid`.
3. **Boolean join selects (`andOr1` through `andOr9`)**: Have `name="andOr1"`..`name="andOr9"` but no `id` or `data-testid`.
4. **Sort form (`form[name="tableSortForm"]`)**: Missing `id` / `data-testid`.
5. **Column toggle checkboxes (`input.togCol`, values `0`–`8`)**: Missing `id` and `data-testid`.
6. **Flexigrid pagination controls**: Rows-per-page `<select name="rp">` and page number `<input type="text">` lack `id` and `data-testid` (note: Flexigrid is a third-party jQuery plugin; if uneditable, mark fallback with `// TODO(test-id): third-party widget`).

## Numbered Test Scenarios

1. **Students Directory Loads Authenticated (`@smoke @students`)**
   - Navigate with cached `storageState` to `ROUTES.students`.
   - Assert `studentNumber`, `outerSearchButton`, and `flexiGridOuterDiv` / `flexGrid` are visible.

2. **Search Student by Student ID (`@smoke @students`)**
   - Navigate to `ROUTES.students`.
   - Fill `studentNumber` with a known/valid student ID and click `outerSearchButton`.
   - Assert `flexGrid` becomes visible and updates with matching row data.

3. **Toggle Detailed Search Filters (`@regression @students`)**
   - Navigate to `ROUTES.students`.
   - Click `openExtra` (`Detailed Search`) and assert `currentStatus`, `studentDepartment`, `entryTerm`, `degreeEnrolled`, `studentName`, `totalCreditPassed`, `currentCGPA`, `currentCGPAMax`, `maxCGPA`, and `closeExtra` become visible.
   - Click `closeExtra` and assert detailed filter controls are hidden.

4. **Filter & Sort Students by Department and CGPA (`@regression @students`)**
   - Navigate to `ROUTES.students` and expand `openExtra`.
   - Select a department in `studentDepartment`, set `orderBy` and `sortOrder`, and click `outerSearchButton`.
   - Assert `flexGrid` renders sorted results without error.

5. **Students Route Reachability Check (`@smoke @api`)**
   - Send authenticated GET request to `resolveRoute(ROUTES.students)`.
   - Assert HTTP status is `200` and response body contains `Current Students`.
