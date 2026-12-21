# Feature Spec: 09 — Semester Menu Suite (All 12 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Semester/` (one `.spec.ts` file per Semester menu item)

## Audited Semester Menu Screens

| # | Menu Item | Route Key | Spec File | Verified `id`s (`getByTestId`) | Missing IDs |
| --- | --- | --- | --- | --- | --- |
| 1 | All Semesters | `semesters` | `all-semesters.spec.ts` | `flexGrid`, `flexiGridOuterDiv`, `semesterCode`, `openExtra`, `outerSearchButton` | 13 controls |
| 2 | Add New Semester | `addSemester` | `add-new-semester.spec.ts` | `semesterForm`, `semesterName`, `semesterYear`, `semesterCode`, `specialNotes`, `semesterStartDate`, `semesterEndDate` | 23 controls (submit/dates) |
| 3 | Room Settings | `roomSettings` | `room-settings.spec.ts` | `main-container` | 2 controls |
| 4 | Departmentwise Room Allocation | `departmentwiseRoomAllocation` | `departmentwise-room-allocation.spec.ts` | `main-container` | 2 controls |
| 5 | Course Offer Setup | `courseOfferSetup` | `course-offer-setup.spec.ts` | `main-container`, `semesterOffer` | 2 controls |
| 6 | Room Schedule | `roomSchedule` | `room-schedule.spec.ts` | `main-container` | 2 controls |
| 7 | Semester Drop | `semesterDrop` | `semester-drop.spec.ts` | `dropCategory`, `dropType`, `student_id`, `studentName`, `studentDepartment`, `currentStatus`, `semesterCode`, `charge`, `reason`, `approvedBy`, `applicationDate`, `approvalDate`, `submitBtn` | 0 |
| 8 | Pending Registration | `pendingRegistration` | `pending-registration.spec.ts` | `frmRegister`, `semester`, `batch`, `prog`, `selall`, `selalllate` | 1 control (submit) |
| 9 | Final Exam | `finalExam` | `final-exam.spec.ts` | `frmconflict`, `examdate`, `startHour`, `startMin`, `startampm`, `endHour`, `endMin`, `endampm` | 9 controls |
| 10 | Bar Code Reader | `barCodeReader` | `bar-code-reader.spec.ts` | `frmBarCode`, `barcode` | 0 |
| 11 | Pre-advising | `preAdvising` | `pre-advising.spec.ts` | `main-container`, `courses` | 1 control (submit) |
| 12 | Exam Status Change | `examStatusChange` | `exam-status-change.spec.ts` | *(Empty response on server)* | 0 controls |
