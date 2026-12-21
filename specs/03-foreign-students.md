# Feature Spec: 03 — Foreign Students Search & Directory

- **Target URL**: `http://10.102.11.101:8080/simsnew/foreignstudents`
- **Route Key**: `ROUTES.foreignStudents` (`foreignstudents` via `resolveRoute(ROUTES.foreignStudents)`)
- **Primary POM**: `src/pages/ForeignStudentsPage.ts`
- **Target Spec**: `tests/e2e/students/foreign-students.spec.ts`
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/foreignstudents` (`Foreign Students | SIMS`) using cached `playwright/.auth/user.json`.
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).
- Total unique `id` attributes on page: **56** (with 2 duplicate `id`s: `outerSearchAddButton` x2, `rowAddOrder` x3).
- Flexigrid (`#flexGrid`) loads 15 foreign student rows by default; each row's last cell (**Actions**) contains **6** action controls (5 `<a>` links + 1 `<span>` delete icon).

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                         | POM / Component       | `id` Attribute Value | Status               |
| ------------------------------- | --------------------- | -------------------- | -------------------- |
| Student ID input                | `ForeignStudentsPage` | `studentNumber`      | Verified on live DOM |
| Detailed Search button          | `ForeignStudentsPage` | `openExtra`          | Verified on live DOM |
| Close Detailed Search button    | `ForeignStudentsPage` | `closeExtra`         | Verified on live DOM |
| Current Status select           | `ForeignStudentsPage` | `currentStatus`      | Verified on live DOM |
| Department select               | `ForeignStudentsPage` | `studentDepartment`  | Verified on live DOM |
| Entry Term select               | `ForeignStudentsPage` | `entryTerm`          | Verified on live DOM |
| Enrolled Degree select          | `ForeignStudentsPage` | `degreeEnrolled`     | Verified on live DOM |
| Student Name input              | `ForeignStudentsPage` | `studentName`        | Verified on live DOM |
| Total Credit Passed input       | `ForeignStudentsPage` | `totalCreditPassed`  | Verified on live DOM |
| Current CGPA Min input          | `ForeignStudentsPage` | `currentCGPA`        | Verified on live DOM |
| Current CGPA Max input          | `ForeignStudentsPage` | `currentCGPAMax`     | Verified on live DOM |
| Max CGPA input                  | `ForeignStudentsPage` | `maxCGPA`            | Verified on live DOM |
| Sort By select                  | `ForeignStudentsPage` | `orderBy`            | Verified on live DOM |
| Sort Order select               | `ForeignStudentsPage` | `sortOrder`          | Verified on live DOM |
| Add Sort criterion button (`+`) | `ForeignStudentsPage` | `addSort`            | Verified on live DOM |
| Search submit button            | `ForeignStudentsPage` | `outerSearchButton`  | Verified on live DOM |
| Results grid outer container    | `ForeignStudentsPage` | `flexiGridOuterDiv`  | Verified on live DOM |
| Results grid table              | `TableComponent`      | `flexGrid`           | Verified on live DOM |

## Row Actions Column Audit (`#flexGrid tbody tr td:last-child`)

| #   | Action                   | Live DOM Markup / Target                                                             | Expected Route                        | Live Status                                                                   |
| --- | ------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | View Basic Information   | `<a title="View Basic Information" href=".../students/basicview/<id>">`              | `/students/basicview/<id>`            | HTTP 200 (`Student Basic Info \| SIMS`)                                       |
| 2   | View Detail Information  | `<a title="View Detail Information" href=".../students/detailview/<id>">`            | `/students/detailview/<id>`           | HTTP 200 (`Student's Detail Information \| SIMS`)                             |
| 3   | Edit Info                | `<a title="Edit Info" href=".../foreignstudents/edit/<id>">`                         | `/foreignstudents/edit/<id>`          | HTTP 200 (`North South University \| SIMS`)                                   |
| 4   | Delete (App Bug)         | `<span style="\<id>&quot;)'"><img src=".../deletesmall.png"></span>`                 | N/A                                   | **Broken HTML**: missing `<a>` / `onclick` due to malformed `style` attribute |
| 5   | Hold                     | `<a title="Hold" href=".../students/onHold/<id>">`                                   | `/students/onHold/<id>`               | HTTP 200 (`NSU Online`)                                                       |
| 6   | Edit Course Credit Limit | `<a title="Edit Course Credit Limit" href=".../students/editCourseLimit/<id>/<id>">` | `/students/editCourseLimit/<id>/<id>` | HTTP 200 (`Edit Course/Credit Limit \| SIMS`)                                 |

## Missing / Duplicate Test-IDs Flagged for Frontend Addition

1. **Duplicate `id="outerSearchAddButton"`**: Both the wrapper `<div id="outerSearchAddButton" class="linkClass">` and `<input type="button" id="outerSearchAddButton" value="Add Student">` share the same `id`, causing `getByTestId('outerSearchAddButton')` to resolve to 2 elements (strict mode violation). Give the `<input>` a unique `id` / `data-testid` (e.g., `addStudentBtn`).
2. **Duplicate `id="rowAddOrder"`**: Appears 3 times in the sort row container.
3. **Row Action links & Delete icon (`#flexGrid tbody tr td:last-child`)**: None of the 6 row action controls (`basicview`, `detailview`, `foreignstudents/edit`, `deletesmall.png`, `onHold`, `editCourseLimit`) have `id` or `data-testid`. Add per-action `data-testid` attributes.
4. **Page heading `<h3>Foreign Students</h3>`**: Missing `id` / `data-testid`.
5. **Boolean join selects (`andOr1` through `andOr9`)**: Have `name="andOr1"`..`name="andOr9"` but no `id` or `data-testid`.
6. **Flexigrid pagination controls**: Rows-per-page `<select name="rp">` lacks `id` and `data-testid` (third-party Flexigrid widget).

## Numbered Test Scenarios

1. **Foreign Students Directory Loads Authenticated (`@smoke @students @foreign-students`)**
   - Navigate with cached `storageState` to `ROUTES.foreignStudents`.
   - Assert `studentNumber`, `outerSearchButton`, `addStudentButton`, `flexiGridOuterDiv`, `firstResultRow`, and `firstRowDeleteIcon` are visible.

2. **Toggle Detailed Search Filters (`@regression @students @foreign-students`)**
   - Navigate to `ROUTES.foreignStudents`.
   - Click `openExtra` and assert all detailed search controls become visible.
   - Click `closeExtra` and assert detailed filter controls are hidden.

3. **Search & Sort Foreign Students (`@regression @students @foreign-students`)**
   - Navigate to `ROUTES.foreignStudents`, expand `openExtra`, set `orderBy` / `sortOrder`, fill `studentNumber`, and click `outerSearchButton`.
   - Assert input values and `flexiGridOuterDiv` remain visible.

4. **Add Student Button Navigation (`@regression @students @foreign-students`)**
   - Navigate to `ROUTES.foreignStudents` and click `Add Student`.
   - Assert navigation to `/students/insert_new_student`.

5. **Row Action Links Navigation (`@regression @students @foreign-students`)**
   - For the first foreign student row in `flexGrid`, verify each working action button navigates cleanly to its expected route:
     - `View Basic Information` -> `/students/basicview/\d+`
     - `View Detail Information` -> `/students/detailview/\d+`
     - `Edit Info` -> `/foreignstudents/edit/\d+`
     - `Hold` -> `/students/onHold/\d+`
     - `Edit Course Credit Limit` -> `/students/editCourseLimit/\d+/\d+`
