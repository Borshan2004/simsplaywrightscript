# Feature Spec: 12 — Others Menu Suite (All 20 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Others/` (one `.spec.ts` file per Others menu item)

## Audited Others Menu Screens

| # | Menu Item | Route Key | Spec File | Verified `id`s (`getByTestId`) | Missing IDs / Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Rooms | `rooms` | `rooms.spec.ts` | `flexiGridOuterDiv`, `flexGrid`, `roomCode`, `openExtra`, `outerSearchButton`, `outerSearchAddButton` | 11 controls (`andOr*`, row checkboxes, grid pagination) |
| 2 | Room Booking | `roomBooking` | `room-booking.spec.ts` | `frmRoomBooking`, `date`, `room`, `startHour`, `requiredSoftware`, `resultDiv` | 2 controls (`My Dashboard` link, submit/search button) |
| 3 | Faculty List | `faculties` | `faculty-list.spec.ts` | `flexiGridOuterDiv`, `flexGrid`, `facultyCode`, `openExtra`, `outerSearchButton`, `outerSearchAddButton` | 11 controls (`andOr*`, row checkboxes, grid pagination) |
| 4 | Add Faculty | `addFaculty` | `add-faculty.spec.ts` | `facultyFirstName`, `facultyMiddleName`, `facultyLastName`, `departmentCode`, `status`, `semesterCode`, `fNumber`, `facultyDepartment`, `initial`, `supervisorCode`, `facultyRank`, `userType`, `sbmt` | 13 controls (`picture`, `facultyTitle`, `facultyStatus`, `joinedOn`, `facultyGender` radios, `educationInfo`, `facultyAddress`, `citizenship`, `facultyPhone`, etc.) |
| 5 | User Groups | `userGroups` | `user-groups.spec.ts` | `navmenu` | No content-level `id` / `data-testid` attributes on page |
| 6 | Users | `users` | `users.spec.ts` | `flexiGridOuterDiv`, `flexGrid`, `userName`, `openExtra`, `outerSearchButton`, `outerSearchAddButton` | 12 controls (`andOr*`, row checkboxes, grid pagination) |
| 7 | Timeslots | `timeslots` | `timeslots.spec.ts` | `addTime_slot`, `time_slotList`, `flex1` | 6 controls (`Add Time Slot` link, row checkboxes, grid pagination) |
| 8 | Import Library Defaulter | `importLibraryDefaulter` | `import-library-defaulter.spec.ts` | `frmConfig` | 3 controls (`csvfile`, `clearall`, submit button) |
| 9 | View Library Defaulters | `viewLibraryDefaulters` | `view-library-defaulters.spec.ts` | `navmenu` | No content-level `id` / `data-testid` attributes on page |
| 10 | Parent Letter | `parentLetter` | `parent-letter.spec.ts` | `startID`, `endID`, `studentID`, `letter` | 6 controls (`batch`, `status`, `signature`, `signaturealign` radios, submit button) |
| 11 | Manual Evaluation | `manualEvaluation` | `manual-evaluation.spec.ts` | `evopt5`, `evopt4`, `evopt3`, `evopt2`, `evopt1` | 105 controls (`semester`, `courseCode`, `section`, `faculty`, `evaluate[*]` radios, submit) |
| 12 | Parent Address Label | `parentAddressLabel` | `parent-address-label.spec.ts` | `startID`, `endID` | 3 controls (`batch`, `status`, submit button) |
| 13 | Import User Email | `importUserEmail` | `import-user-email.spec.ts` | `frmConfig` | 2 controls (`csvfile`, submit button) |
| 14 | Export Database | `exportDatabase` | `export-database.spec.ts` | *(none — HTTP 500)* | Server returns HTTP 500 on `/common/dbbackup` |
| 15 | Change Records | `changeRecords` | `change-records.spec.ts` | `dataTable_wrapper`, `dataTable`, `dataTable_filter`, `newActivity`, `recordType`, `studentNumber`, `office` | 15 controls (`Add New Record` button, `dataTable_length`, search input, `View` links) |
| 16 | Meeting Scheduler | `meetingScheduler` | `meeting-scheduler.spec.ts` | `frmMeeting`, `to`, `date`, `resultDiv` | 1 control (submit/search button) |
| 17 | Student Status Detail | `studentStatusDetail` | `student-status-detail.spec.ts` | `frmbill`, `studentID` | 3 controls (`semesterID`, submit button, secondary button) |
| 18 | Faculty Email Request | `facultyEmailRequest` | `faculty-email-request.spec.ts` | `categoryTable` | 4 controls (request buttons, modal close buttons) |
| 19 | Faculty Email Report | `facultyEmailReport` | `faculty-email-report.spec.ts` | `dataTable_wrapper`, `dataTable`, `dataTable_filter` | 2 controls (`dataTable_length`, search input) |
| 20 | Bus Service | `busService` | `bus-service.spec.ts` | `navmenu` | No content-level `id` / `data-testid` attributes on page |

## Test Blueprint

- Each of the 20 specs in `tests/e2e/Others/` includes:
  - `@smoke` test: navigates via the corresponding Page Object `goto()`, verifies the expected URL pattern and visible root/form/table/navbar locator. (`export-database.spec.ts` is marked `test.fixme` because `/common/dbbackup` returns HTTP 500.)
  - `@regression` test (`test.fixme`): documents the end-to-end interactive flow blocked on missing `id` / `data-testid` attributes (or server HTTP 500 for Export Database).
