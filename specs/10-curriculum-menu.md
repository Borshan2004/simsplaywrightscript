# Feature Spec: 10 — Curriculum Menu Suite (All 10 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Curriculum/` (one `.spec.ts` file per Curriculum menu item)

## Audited Curriculum Menu Screens

| #   | Menu Item                  | Route Key                  | Spec File                            | Verified `id`s (`getByTestId`)                                                                                                                          | Missing IDs                           |
| --- | -------------------------- | -------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 1   | Courses                    | `courses`                  | `courses.spec.ts`                    | `flexiGridOuterDiv`, `courseCode`, `openExtra`, `outerSearchButton`                                                                                     | 10 controls                           |
| 2   | Departments                | `departments`              | `departments.spec.ts`                | `flexiGridOuterDiv`, `departmentCode`, `openExtra`, `outerSearchButton`                                                                                 | 10 controls                           |
| 3   | Add New Departments        | `addDepartment`            | `add-new-departments.spec.ts`        | `departmentForm`, `departmentCode`, `departmentName`, `departmentSalutation`, `departmentChairEmail`                                                    | 1 control (submit)                    |
| 4   | Degrees                    | `degrees`                  | `degrees.spec.ts`                    | `flexiGridOuterDiv`, `degreeCode`, `openExtra`, `outerSearchButton`                                                                                     | 17 controls                           |
| 5   | Add New Degree             | `addDegree`                | `add-new-degree.spec.ts`             | `degreeForm`, `degreeName`, `departmentID`, `degreeDescription`, `degreeLevel`, `degreeShortName`, `totalCredit`, `probationMargin`, `degreeSalutation` | 3 controls (submit)                   |
| 6   | Fees Management            | `feesManagement`           | `fees-management.spec.ts`            | `roomsdept`, `main-container`                                                                                                                           | 181 controls                          |
| 7   | Departmentwise Course fees | `departmentwiseCourseFees` | `departmentwise-course-fees.spec.ts` | `roomsdept`, `main-container`                                                                                                                           | 199 controls                          |
| 8   | Prerequisite Courses       | `prerequisiteCourses`      | `prerequisite-courses.spec.ts`       | `department`, `main-container`                                                                                                                          | 1 control                             |
| 9   | Setup New Curriculum       | `setupNewCurriculum`       | `setup-new-curriculum.spec.ts`       | `newC`, `programCode`, `programCodeList`, `cName`, `semester`, `inputButton`                                                                            | 1 control                             |
| 10  | View Existing Curriculum   | `viewExistingCurriculum`   | `view-existing-curriculum.spec.ts`   | `main-container`, `studentList`, `saveBtn`                                                                                                              | 3 controls (+ duplicate `isComplete`) |
