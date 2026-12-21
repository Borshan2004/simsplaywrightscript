# Feature Spec: 02 — Current Students Search & Directory

- **Target URL**: `http://10.102.11.101:8080/simsnew/students`
- **Route Key**: `ROUTES.students` (`students` via `resolveRoute(ROUTES.students)`)
- **Primary POM**: `src/pages/StudentsPage.ts`
- **Target Spec**: `tests/e2e/students/students.spec.ts`
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/students` (`Current Students | SIMS`) using cached `playwright/.auth/user.json`.
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).
- Total unique `id` attributes on page: **56** (with 2 duplicate `id`s: `outerSearchAddButton` x2, `rowAddOrder` x3).
- Flexigrid (`#flexGrid`) loads 15 student rows by default; each row's last cell (**Actions**) contains **9** action controls (8 `<a>` links + 1 `<span>` delete icon).

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                         | POM / Component  | `id` Attribute Value | Status               |
| ------------------------------- | ---------------- | -------------------- | -------------------- |
| Student ID input                | `StudentsPage`   | `studentNumber`      | Verified on live DOM |
| Detailed Search button          | `StudentsPage`   | `openExtra`          | Verified on live DOM |
| Close Detailed Search button    | `StudentsPage`   | `closeExtra`         | Verified on live DOM |
| Current Status select           | `StudentsPage`   | `currentStatus`      | Verified on live DOM |
| Department select               | `StudentsPage`   | `studentDepartment`  | Verified on live DOM |
| Entry Term select               | `StudentsPage`   | `entryTerm`          | Verified on live DOM |
| Enrolled Degree select          | `StudentsPage`   | `degreeEnrolled`     | Verified on live DOM |
| Student Name input              | `StudentsPage`   | `studentName`        | Verified on live DOM |
| Total Credit Passed input       | `StudentsPage`   | `totalCreditPassed`  | Verified on live DOM |
| Current CGPA Min input          | `StudentsPage`   | `currentCGPA`        | Verified on live DOM |
| Current CGPA Max input          | `StudentsPage`   | `currentCGPAMax`     | Verified on live DOM |
| Max CGPA input                  | `StudentsPage`   | `maxCGPA`            | Verified on live DOM |
| Sort By select                  | `StudentsPage`   | `orderBy`            | Verified on live DOM |
| Sort Order select               | `StudentsPage`   | `sortOrder`          | Verified on live DOM |
| Add Sort criterion button (`+`) | `StudentsPage`   | `addSort`            | Verified on live DOM |
| Search submit button            | `StudentsPage`   | `outerSearchButton`  | Verified on live DOM |
| Results grid outer container    | `StudentsPage`   | `flexiGridOuterDiv`  | Verified on live DOM |
| Results grid table              | `TableComponent` | `flexGrid`           | Verified on live DOM |

## Row Actions Column Audit (`#flexGrid tbody tr td:last-child`)

| #   | Action                   | Live DOM Markup / Target                                                              | Expected Route                                     | Live Status                                                                   |
| --- | ------------------------ | ------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | View Basic Information   | `<a title="View Basic Information" href=".../students/basicview/<id>">`               | `/students/basicview/<id>`                         | HTTP 200 (`Student Basic Info \| SIMS`)                                       |
| 2   | View Detail Information  | `<a title="View Detail Information" href=".../students/detailview/<id>">`             | `/students/detailview/<id>`                        | HTTP 200 (`Student's Detail Information \| SIMS`)                             |
| 3   | Edit Basic               | `<a title="Edit Basic" href=".../students/insertionupdate_edit_basic/<id>/<id>">`     | `/students/insertionupdate_edit_basic/<id>/<id>`   | HTTP 200 (`Student Information Basic \| SIMS`)                                |
| 4   | Edit Contact             | `<a title="Edit Contact" href=".../students/insertionupdate_edit_contact/<id>/<id>">` | `/students/insertionupdate_edit_contact/<id>/<id>` | HTTP 200 (`North South University \| SIMS`)                                   |
| 5   | Edit Waiver              | `<a title="Edit Waiver" href=".../students/insertionupdate_edit_waiver/<id>/<id>">`   | `/students/insertionupdate_edit_waiver/<id>/<id>`  | HTTP 200 (`Add edit waiver \| SIMS`)                                          |
| 6   | Edit Status              | `<a title="Edit Status" href=".../students/insertionupdate_edit_status/<id>/<id>">`   | `/students/insertionupdate_edit_status/<id>/<id>`  | HTTP 200 (`North South University \| SIMS`)                                   |
| 7   | Delete (App Bug)         | `<span style="\16525&quot;)'"><img src=".../deletesmall.png"></span>`                 | N/A                                                | **Broken HTML**: missing `<a>` / `onclick` due to malformed `style` attribute |
| 8   | Hold                     | `<a title="Hold" href=".../students/onHold/<id>">`                                    | `/students/onHold/<id>`                            | HTTP 200 (`NSU Online`)                                                       |
| 9   | Edit Course Credit Limit | `<a title="Edit Course Credit Limit" href=".../students/editCourseLimit/<id>/<id>">`  | `/students/editCourseLimit/<id>/<id>`              | HTTP 200 (`Edit Course/Credit Limit \| SIMS`)                                 |

## Missing / Duplicate Test-IDs Flagged for Frontend Addition

1. **Duplicate `id="outerSearchAddButton"`**: Both the wrapper `<div id="outerSearchAddButton" class="linkClass">` and `<input type="button" id="outerSearchAddButton" value="Add Student">` share the same `id`, causing `getByTestId('outerSearchAddButton')` to resolve to 2 elements (strict mode violation). Give the `<input>` a unique `id` / `data-testid` (e.g., `addStudentBtn`).
2. **Duplicate `id="rowAddOrder"`**: Appears 3 times in the sort row container.
3. **Row Action links & Delete icon (`#flexGrid tbody tr td:last-child`)**: None of the 9 row action controls (`basicview`, `detailview`, `insertionupdate_edit_basic`, `insertionupdate_edit_contact`, `insertionupdate_edit_waiver`, `insertionupdate_edit_status`, `deletesmall.png`, `onHold`, `editCourseLimit`) have `id` or `data-testid`. Add per-action `data-testid` attributes (e.g., `action-basicview-<id>`).
4. **Page heading `<h3>Current Students</h3>`**: Missing `id` / `data-testid`.
5. **Boolean join selects (`andOr1` through `andOr9`)**: Have `name="andOr1"`..`name="andOr9"` but no `id` or `data-testid`.
6. **Sort form (`form[name="tableSortForm"]`)**: Missing `id` / `data-testid`.
7. **Column toggle checkboxes (`input.togCol`, values `0`–`8`)**: Missing `id` and `data-testid`.
8. **Flexigrid pagination controls**: Rows-per-page `<select name="rp">` and page number `<input type="text">` lack `id` and `data-testid` (Flexigrid is a third-party jQuery plugin; fallback marked with `// TODO(test-id): third-party widget`).

## Numbered Test Scenarios

1. **Students Directory Loads Authenticated (`@smoke @students`)**
   - Navigate with cached `storageState` to `ROUTES.students`.
   - Assert `studentNumber`, `outerSearchButton`, `flexiGridOuterDiv`, and at least one row in `flexGrid` are visible.

2. **Toggle Detailed Search Filters (`@regression @students`)**
   - Navigate to `ROUTES.students`.
   - Click `openExtra` (`Detailed Search`) and assert `currentStatus`, `studentDepartment`, `entryTerm`, `degreeEnrolled`, `studentName`, `totalCreditPassed`, `currentCGPA`, `currentCGPAMax`, `maxCGPA`, and `closeExtra` become visible.
   - Click `closeExtra` and assert detailed filter controls are hidden.

3. **Search & Sort Students (`@regression @students`)**
   - Navigate to `ROUTES.students`, expand `openExtra`, set `orderBy` / `sortOrder`, fill `studentNumber`, and click `outerSearchButton`.
   - Assert input values and `flexiGridOuterDiv` remain visible.

4. **Add Student Button Navigation (`@regression @students`)**
   - Navigate to `ROUTES.students` and click the `Add Student` button.
   - Assert navigation to `/students/insert_new_student`.

5. **Row Action Links Navigation (`@regression @students`)**
   - For the first student row in `flexGrid`, verify each working action button navigates cleanly to its expected route:
     - `View Basic Information` -> `/students/basicview/\d+`
     - `View Detail Information` -> `/students/detailview/\d+`
     - `Edit Basic` -> `/students/insertionupdate_edit_basic/\d+/\d+`
     - `Edit Contact` -> `/students/insertionupdate_edit_contact/\d+/\d+`
     - `Edit Waiver` -> `/students/insertionupdate_edit_waiver/\d+/\d+`
     - `Edit Status` -> `/students/insertionupdate_edit_status/\d+/\d+`
     - `Hold` -> `/students/onHold/\d+`
     - `Edit Course Credit Limit` -> `/students/editCourseLimit/\d+/\d+`
   - Also verify the Delete icon (`deletesmall.png`) is rendered in the Actions cell (noting it currently has no working handler in the app).
