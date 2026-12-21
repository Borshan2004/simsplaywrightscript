# Feature Spec: 05 — Graduates Search & Directory

- **Target URL**: `http://10.102.11.101:8080/simsnew/graduates`
- **Route Key**: `ROUTES.graduates` (`graduates` via `resolveRoute(ROUTES.graduates)`)
- **Primary POM**: `src/pages/GraduatesPage.ts`
- **Target Spec**: `tests/e2e/students/graduates.spec.ts`
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/graduates` (`Graduates | SIMS`) using cached `playwright/.auth/user.json`.
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).
- Total unique `id` attributes on page: **49** (with 1 duplicate `id`: `rowAddOrder` x3).
- Flexigrid (`#flexGrid`) loads 15 graduate rows by default; each row's last cell (**Actions**) contains **5** `<a>` action controls.

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                         | POM / Component  | `id` Attribute Value | Status               |
| ------------------------------- | ---------------- | -------------------- | -------------------- |
| Student ID input                | `GraduatesPage`  | `studentNumber`      | Verified on live DOM |
| Detailed Search button          | `GraduatesPage`  | `openExtra`          | Verified on live DOM |
| Close Detailed Search button    | `GraduatesPage`  | `closeExtra`         | Verified on live DOM |
| Department select               | `GraduatesPage`  | `studentDepartment`  | Verified on live DOM |
| Entry Term select               | `GraduatesPage`  | `entryTerm`          | Verified on live DOM |
| Enrolled Degree select          | `GraduatesPage`  | `degreeEnrolled`     | Verified on live DOM |
| Student Name input              | `GraduatesPage`  | `studentName`        | Verified on live DOM |
| Sort By select                  | `GraduatesPage`  | `orderBy`            | Verified on live DOM |
| Sort Order select               | `GraduatesPage`  | `sortOrder`          | Verified on live DOM |
| Add Sort criterion button (`+`) | `GraduatesPage`  | `addSort`            | Verified on live DOM |
| Search submit button            | `GraduatesPage`  | `outerSearchButton`  | Verified on live DOM |
| Results grid outer container    | `GraduatesPage`  | `flexiGridOuterDiv`  | Verified on live DOM |
| Results grid table              | `TableComponent` | `flexGrid`           | Verified on live DOM |

## Row Actions Column Audit (`#flexGrid tbody tr td:last-child`)

| #   | Action                  | Live DOM Markup / Target                                                                                               | Expected Route / Handler               | Live Status                                                       |
| --- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------- |
| 1   | View Basic Information  | `<a title="View Basic Information" href=".../students/basicview/<id>">`                                                | `/students/basicview/<id>`             | HTTP 200 (`Student Basic Info \| SIMS`)                           |
| 2   | View Detail Information | `<a title="View Detail Information" href=".../students/detailview/<id>">`                                              | `/students/detailview/<id>`            | HTTP 200 (`Student's Detail Information \| SIMS`)                 |
| 3   | Edit Info               | `<a title="Edit Info" href=".../graduates/insertionupdate/<id>/<id>">`                                                 | `/graduates/insertionupdate/<id>/<id>` | HTTP 200 (`North South University \| SIMS`)                       |
| 4   | Delete                  | `<a title="Delete" href="#" class="ajaxDelete" onclick="javascript: delete_row(&quot;Delete&quot;,&quot;<id>&quot;)">` | `delete_row("Delete", "<id>")`         | Present (valid `<a>` handler; not invoked to avoid data mutation) |
| 5   | Edit Graduate Basic     | `<a title="Edit Graduate Basic" href=".../students/editGraduateBasic/<id>">`                                           | `/students/editGraduateBasic/<id>`     | HTTP 200 (`North South University \| SIMS`)                       |

## Missing / Duplicate Test-IDs Flagged for Frontend Addition

1. **Duplicate `id="rowAddOrder"`**: Appears 3 times in the sort row container.
2. **Row Action links (`#flexGrid tbody tr td:last-child a`)**: None of the 5 row action links (`basicview`, `detailview`, `graduates/insertionupdate`, `ajaxDelete`, `editGraduateBasic`) have `id` or `data-testid`.
3. **Page heading `<h3>Graduates</h3>`**: Missing `id` / `data-testid`.
4. **Boolean join selects (`andOr1`, `andOr3`..`andOr6`)**: Have `name` attributes but no `id` or `data-testid`.
5. **Flexigrid pagination controls**: Rows-per-page `<select name="rp">` lacks `id` and `data-testid`.

## Numbered Test Scenarios

1. **Graduates Directory Loads Authenticated (`@smoke @students @graduates`)**
   - Navigate with cached `storageState` to `ROUTES.graduates`.
   - Assert `studentNumber`, `outerSearchButton`, `flexiGridOuterDiv`, `firstResultRow`, and `firstRowDeleteLink` are visible.

2. **Toggle Detailed Search Filters (`@regression @students @graduates`)**
   - Navigate to `ROUTES.graduates`.
   - Click `openExtra` and assert `studentDepartment`, `entryTerm`, `degreeEnrolled`, `studentName`, and `closeExtra` become visible.
   - Click `closeExtra` and assert detailed filter controls are hidden.

3. **Search & Sort Graduates (`@regression @students @graduates`)**
   - Navigate to `ROUTES.graduates`, expand `openExtra`, set `orderBy` / `sortOrder`, fill `studentNumber`, and click `outerSearchButton`.
   - Assert input values and `flexiGridOuterDiv` remain visible.

4. **Row Action Links Navigation (`@regression @students @graduates`)**
   - For the first graduate row in `flexGrid`, verify each navigation action button navigates cleanly to its expected route:
     - `View Basic Information` -> `/students/basicview/\d+`
     - `View Detail Information` -> `/students/detailview/\d+`
     - `Edit Info` -> `/graduates/insertionupdate/\d+/\d+`
     - `Edit Graduate Basic` -> `/students/editGraduateBasic/\d+`
