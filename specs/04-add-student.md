# Feature Spec: 04 — Add New Student

- **Target URL**: `http://10.102.11.101:8080/simsnew/students/insert_new_student`
- **Route Key**: `ROUTES.addStudent` (`students/insert_new_student` via `resolveRoute(ROUTES.addStudent)`)
- **Primary POM**: `src/pages/AddStudentPage.ts`
- **Data Factory**: `src/data/factories/student.factory.ts`
- **Target Spec**: `tests/e2e/students/add-student.spec.ts`
- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`

## Live DOM Audit Summary

- Inspected live `http://10.102.11.101:8080/simsnew/students/insert_new_student` (`Add New Student | SIMS`) using cached `playwright/.auth/user.json`.
- `data-testid` count: **0** (`TEST_ID_ATTRIBUTE=id` in `.env` is required).
- Form action: `POST http://10.102.11.101:8080/simsnew/students/insertionupdate/0` (`noValidate: false`).

## Audited Test-ID Table (`getByTestId` with `TEST_ID_ATTRIBUTE=id`)

| Element                                 | POM / Component  | `id` Attribute Value                                                | Required          | Status               |
| --------------------------------------- | ---------------- | ------------------------------------------------------------------- | ----------------- | -------------------- |
| Photo file input                        | `AddStudentPage` | `fileToUpload`                                                      | Yes               | Verified on live DOM |
| Upload photo button                     | `AddStudentPage` | `buttonUpload`                                                      | No                | Verified on live DOM |
| Student ID input                        | `AddStudentPage` | `studentNumber`                                                     | Yes               | Verified on live DOM |
| Status select                           | `AddStudentPage` | `studentStatus`                                                     | Yes               | Verified on live DOM |
| Department select                       | `AddStudentPage` | `studentDepartment`                                                 | Yes               | Verified on live DOM |
| Initial select                          | `AddStudentPage` | `studentInitial`                                                    | No                | Verified on live DOM |
| First Name input                        | `AddStudentPage` | `studentFirstName`                                                  | Yes               | Verified on live DOM |
| Middle Name input                       | `AddStudentPage` | `studentMiddleName`                                                 | No                | Verified on live DOM |
| Last Name input                         | `AddStudentPage` | `studentLastName`                                                   | No                | Verified on live DOM |
| Birth Date / Month / Year               | `AddStudentPage` | `birthDate`, `birthMonth`, `birthYear`                              | No                | Verified on live DOM |
| Degree Enrolled select                  | `AddStudentPage` | `degreeEnrolled`                                                    | No                | Verified on live DOM |
| Entry Year / Term selects               | `AddStudentPage` | `entryYear`, `entryTerm`                                            | No                | Verified on live DOM |
| Personal Email input                    | `AddStudentPage` | `personalEmail`                                                     | No                | Verified on live DOM |
| Mobile Number input                     | `AddStudentPage` | `mobileNumber`                                                      | Yes               | Verified on live DOM |
| Current Status select                   | `AddStudentPage` | `currentStatus`                                                     | No                | Verified on live DOM |
| Marital Status / Blood Group            | `AddStudentPage` | `maritalStatus`, `bloodGroup`                                       | No                | Verified on live DOM |
| Sex radio (`M` / `F`)                   | `AddStudentPage` | `sexMale`, `sexFemale`                                              | Yes               | Verified on live DOM |
| Citizenship / Phone / PostCode / City   | `AddStudentPage` | `citizenship`, `studentPhone`, `studentPostCode`, `studentCity`     | No                | Verified on live DOM |
| Mailing Address textarea                | `AddStudentPage` | `studentMailingAddress`                                             | Yes               | Verified on live DOM |
| Father's Name input                     | `AddStudentPage` | `fatherName`                                                        | Yes               | Verified on live DOM |
| Guardian/Parent Name input              | `AddStudentPage` | `parentName`                                                        | No                | Verified on live DOM |
| Mother's Name input                     | `AddStudentPage` | `motherName`                                                        | Yes               | Verified on live DOM |
| Parent Email / Phone / Mobile / Address | `AddStudentPage` | `parentEmail`, `parentPhone`, `parentMobileNumber`, `parentAddress` | `parentPhone` Yes | Verified on live DOM |
| Back button                             | `AddStudentPage` | `backButtonStudent`                                                 | No                | Verified on live DOM |
| Submit button                           | `AddStudentPage` | `SubmitButtonStudent`                                               | No                | Verified on live DOM |

## Missing / Duplicate Test-IDs Flagged for Frontend Addition

1. **Duplicate `id="OlevelMarkSheetSubmittedYes"` / `id="OlevelMarkSheetSubmittedNo"`** (2 occurrences each).
2. **Duplicate `id="studentsParentInformationFormTable"`** (2 occurrences).
3. **`statusChangeReason` and `leave` inputs**: Have `name` attributes but no `id` or `data-testid`.
4. **Main `<form>`**: Has no `id` or `data-testid`.

## Numbered Test Scenarios

1. **Add New Student Form Loads Authenticated (`@smoke @students @add-student`)**
   - Navigate with cached `storageState` to `ROUTES.addStudent`.
   - Assert required inputs (`studentNumber`, `studentStatus`, `studentDepartment`, `studentFirstName`, `mobileNumber`, `SubmitButtonStudent`) are visible.

2. **Fill Required & Optional Fields and Submit New Student (`@regression @students @add-student`)**
   - Navigate to `ROUTES.addStudent`.
   - Build dynamic student data via `buildNewStudentData()`.
   - Attach a valid PNG photo to `fileToUpload`, fill all required + key optional fields, and click `SubmitButtonStudent`.
   - Assert form submits cleanly without staying blocked on client-side validation (HTTP 200 / redirects or renders response without server 500 error).
