# Feature Spec: 14 — Remaining Students Menu Screens

Covers the remaining 8 screens under the **Students** navigation menu that were not yet scripted:

1. **Import New Students** (`ROUTES.importNewStudents` -> `control/newstudent`)
2. **Import Graduate Students** (`ROUTES.importGraduateStudents` -> `control/gradstudent`)
3. **Import Course Waivers** (`ROUTES.importCourseWaivers` -> `control/importcoursewaiver`)
4. **Import Pre-advised Courses** (`ROUTES.importPreAdvisedCourses` -> `control/importpreadvising`)
5. **Student Course Analysis** (`ROUTES.studentCourseAnalysis` -> `students/analysis`)
6. **Import New Student From Admission Server** (`ROUTES.importStudentFromAdmissionServer` -> `control/importfromserver`)
7. **Class Attendance** (`ROUTES.classAttendance` -> `students/studentAttendance`)
8. **Convocation Image Upload** (`ROUTES.convocationImageUpload` -> `students/convocationImage`)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Target POMs**: `src/pages/students/*.ts`
- **Target Specs**: `tests/e2e/students/*.spec.ts`

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Screen                               | Element             | POM                                    | `id` Attribute Value | Status               |
| ------------------------------------ | ------------------- | -------------------------------------- | -------------------- | -------------------- |
| Import New Students                  | Import form         | `ImportNewStudentsPage`                | `frmConfig`          | Verified on live DOM |
| Import New Students                  | Target table select | `ImportNewStudentsPage`                | `select`             | Verified on live DOM |
| Import New Students                  | Fields multi-select | `ImportNewStudentsPage`                | `fields`             | Verified on live DOM |
| Import Graduate Students             | Import form         | `ImportGraduateStudentsPage`           | `frmConfig`          | Verified on live DOM |
| Import Course Waivers                | Import form         | `ImportCourseWaiversPage`              | `frmConfig`          | Verified on live DOM |
| Import Pre-advised Courses           | Import form         | `ImportPreAdvisedCoursesPage`          | `frmConfig`          | Verified on live DOM |
| Student Course Analysis              | Main container      | `StudentCourseAnalysisPage`            | `main-container`     | Verified on live DOM |
| Import Student From Admission Server | Main container      | `ImportStudentFromAdmissionServerPage` | `main-container`     | Verified on live DOM |
| Import Student From Admission Server | Import type select  | `ImportStudentFromAdmissionServerPage` | `type`               | Verified on live DOM |
| Class Attendance                     | Main container      | `ClassAttendancePage`                  | `main-container`     | Verified on live DOM |
| Convocation Image Upload             | Search form         | `ConvocationImageUploadPage`           | `frmbill`            | Verified on live DOM |
| Convocation Image Upload             | Student ID input    | `ConvocationImageUploadPage`           | `studentID`          | Verified on live DOM |

## Missing Test-IDs Flagged for Frontend Addition

1. **Import New Students (`control/newstudent`)**: `input[name="csvfile"]` and submit button (`input[type="submit"]`) lack `id` / `data-testid`.
2. **Import Graduate Students (`control/gradstudent`)**: `input[name="csvfile"]` and submit button (`input[type="submit"]`) lack `id` / `data-testid`.
3. **Import Course Waivers (`control/importcoursewaiver`)**: `input[name="csvfile"]` and submit button (`input[type="submit"]`) lack `id` / `data-testid`.
4. **Import Pre-advised Courses (`control/importpreadvising`)**: `input[name="csvfile"]` and submit button (`input[type="submit"]`) lack `id` / `data-testid`.
5. **Student Course Analysis (`students/analysis`)**: Page heading `<h3>Student Course Analysis</h3>` and notice `<h4>Please use Degree Analysis Dashboard !!!</h4>` lack `id` / `data-testid`.
6. **Import New Student From Admission Server (`control/importfromserver`)**: `input[name="studentNumber"]`, `input[name="semesterCode"]`, and `input[name="submit"]` lack `id` / `data-testid`.
7. **Class Attendance (`students/studentAttendance`)**: `select[name="semesterCode"]`, `input[name="course"]`, `input[name="section"]`, `input[type="submit"]` (`Search`), and the attendance table lack `id` / `data-testid`.
8. **Convocation Image Upload (`students/convocationImage`)**: `input[type="submit"]` (`Search`) and results `table.table-bordered` lack `id` / `data-testid`.

## Numbered Test Scenarios

1. **Import New Students (`import-new-students.spec.ts`)**
   - `@smoke @students @import-new-students`: Loads `ROUTES.importNewStudents` and asserts `frmConfig`, `select`, and `fields` are visible.
   - `@regression` (`test.fixme`): Upload CSV file — blocked on missing `id` / `data-testid` on `csvfile` and submit button.

2. **Import Graduate Students (`import-graduate-students.spec.ts`)**
   - `@smoke @students @import-graduate-students`: Loads `ROUTES.importGraduateStudents` and asserts `frmConfig` is visible.
   - `@regression` (`test.fixme`): Upload graduate CSV file — blocked on missing `id` / `data-testid` on `csvfile` and submit button.

3. **Import Course Waivers (`import-course-waivers.spec.ts`)**
   - `@smoke @students @import-course-waivers`: Loads `ROUTES.importCourseWaivers` and asserts `frmConfig` is visible.
   - `@regression` (`test.fixme`): Upload course waiver CSV file — blocked on missing `id` / `data-testid` on `csvfile` and submit button.

4. **Import Pre-advised Courses (`import-pre-advised-courses.spec.ts`)**
   - `@smoke @students @import-pre-advised-courses`: Loads `ROUTES.importPreAdvisedCourses` and asserts `frmConfig` is visible.
   - `@regression` (`test.fixme`): Upload pre-advised courses CSV file — blocked on missing `id` / `data-testid` on `csvfile` and submit button.

5. **Student Course Analysis (`student-course-analysis.spec.ts`)**
   - `@smoke @students @student-course-analysis`: Loads `ROUTES.studentCourseAnalysis` and asserts `main-container` is visible and URL matches `/students/analysis`.

6. **Import New Student From Admission Server (`import-student-from-admission-server.spec.ts`)**
   - `@smoke @students @import-student-from-admission-server`: Loads `ROUTES.importStudentFromAdmissionServer` and asserts `main-container` and `type` select are visible.
   - `@regression` (`test.fixme`): Import student from admission server — blocked on missing `id` / `data-testid` on `studentNumber`, `semesterCode`, and `submit`.

7. **Class Attendance (`class-attendance.spec.ts`)**
   - `@smoke @students @class-attendance`: Loads `ROUTES.classAttendance` and asserts `main-container` is visible and URL matches `/students/studentAttendance`.
   - `@regression` (`test.fixme`): Search class attendance by semester, course, and section — blocked on missing `id` / `data-testid` on filter controls and `Search` button.

8. **Convocation Image Upload (`convocation-image-upload.spec.ts`)**
   - `@smoke @students @convocation-image-upload`: Loads `ROUTES.convocationImageUpload` and asserts `frmbill` and `studentID` are visible.
   - `@regression` (`test.fixme`): Search student for convocation image upload — blocked on missing `id` / `data-testid` on `Search` submit button.
