# Feature Spec: 08 — Advising Menu Suite (All 22 Remaining Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Advising/` (one `.spec.ts` file per Advising menu item)

## Audited Advising Menu Screens

| #   | Menu Item                          | Route Key                 | Spec File                            | Verified `id`s (`getByTestId`)                                                                   | Missing IDs                |
| --- | ---------------------------------- | ------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------- |
| 1   | Generate Student Password          | `generateStudentPassword` | `generate-student-password.spec.ts`  | `frmConfig`, `userType`, `startID`, `endID`                                                      | 3 controls (submit/radios) |
| 2   | Advising Schedule                  | `advisingSchedule`        | `advising-schedule.spec.ts`          | `frmConfig`, `batch`, `program`, `startID`, `endID`, `studentID`, `date`, `startTime`, `endTime` | 1 control (submit)         |
| 3   | Import Advising Schedule           | `importAdvisingSchedule`  | `import-advising-schedule.spec.ts`   | `frmConfig`, `contentwrapper`                                                                    | 4 controls (file/submit)   |
| 4   | View Advising Schedule             | `viewAdvisingSchedule`    | `view-advising-schedule.spec.ts`     | `contentwrapper`                                                                                 | 1 control                  |
| 5   | Advising Slip Print                | `advisingSlipPrint`       | `advising-slip-print.spec.ts`        | `frmAdvising`, `studentID`, `semesterID`                                                         | 1 control (submit)         |
| 6   | Pre-advising Slip Print            | `preAdvisingSlipPrint`    | `pre-advising-slip-print.spec.ts`    | `frmAdvising`, `studentID`, `semesterID`                                                         | 1 control (submit)         |
| 7   | Add New Section                    | `addSection`              | `add-new-section.spec.ts`            | `re_table`, `btn1`, `main-container`                                                             | 9 controls                 |
| 8   | Current Offered Courses            | `offeredCourses`          | `current-offered-courses.spec.ts`    | `offersTable`, `myBtn`, `semesterCode`                                                           | 2 controls                 |
| 9   | Student Advising Records           | `advising`                | `student-advising-records.spec.ts`   | `frmAdvising`, `studentID`                                                                       | 4 controls                 |
| 10  | Student Enrollment List            | `enrollmentList`          | `student-enrollment-list.spec.ts`    | `semester`, `batch`, `offerid`, `listtype`, `showAll`                                            | 3 controls                 |
| 11  | Details Course Offering            | `detailsCourseOffering`   | `details-course-offering.spec.ts`    | `detailOffersTable`, `semesterCode`                                                              | 2 controls                 |
| 12  | Courses By Faculty                 | `coursesByFaculty`        | `courses-by-faculty.spec.ts`         | `departmentCode`, `courseCode`, `facultyInitial`, `semesterCode`                                 | 3 controls                 |
| 13  | Section Cancellation               | `sectionCancellation`     | `section-cancellation.spec.ts`       | `main-container`                                                                                 | 4 controls                 |
| 14  | Section Faculty Change             | `sectionFacultyChange`    | `section-faculty-change.spec.ts`     | `main-container`                                                                                 | 4 controls                 |
| 15  | Section Room Change                | `sectionRoomChange`       | `section-room-change.spec.ts`        | `rc-search`, `rc-semester`, `rc-course`, `rc-section`                                            | 1 control (submit)         |
| 16  | Section Seat Capacity (Individual) | `sectionSeatCapacity`     | `section-seat-capacity.spec.ts`      | `main-container`                                                                                 | 4 controls                 |
| 17  | Course Reservation                 | `courseReservation`       | `course-reservation.spec.ts`         | _(Feature disabled on server)_                                                                   | 0 controls                 |
| 18  | Probation management               | `probation`               | `probation-management.spec.ts`       | `resForm`, `allowedStudent`                                                                      | 2 controls                 |
| 19  | Section Capacity Change            | `sectionCapacityChange`   | `section-capacity-change.spec.ts`    | `main-container`                                                                                 | 4 controls                 |
| 20  | Advising Users Privilege           | `advisingUsersPrivilege`  | `advising-users-privilege.spec.ts`   | `userForm`, `userType`, `maxCourse`, `maxCredit`, `inputButton`                                  | 9 controls                 |
| 21  | Setup Dept. Course Offering        | `setupDeptCourseOffering` | `setup-dept-course-offering.spec.ts` | `semesterOffer`, `main-container`                                                                | 1 control (submit)         |

> Note: `Advising Configuration` (`control/config`) is documented in `specs/07-advising-config.md` and `tests/e2e/Advising/advising-config.spec.ts`.
