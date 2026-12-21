# Feature Spec: 11 — Reports Menu Suite (All 46 Screens)

- **Auth State**: Reuses cached `playwright/.auth/user.json` from `tests/setup/auth.setup.ts`
- **Test-ID Attribute**: `TEST_ID_ATTRIBUTE=id` (`data-testid` count is `0` across all inspected screens)
- **Specs Folder**: `tests/e2e/Reports/` (one `.spec.ts` file per Reports menu item)

## Audited Reports Menu Screens

| # | Category | Menu Item | Route Key | Spec File | Verified `id`s (`getByTestId`) | Missing IDs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Advising Reports | Advising Status | `advisingStatusReport` | `advising-status.spec.ts` | `main-container`, `frmConfig`, `semesterCode`, `date`, `type` | 2 controls |
| 2 | Advising Reports | Program wise Advising Report | `programWiseAdvisingReport` | `program-wise-advising-report.spec.ts` | `main-container`, `frmConfig`, `semesterCode`, `type` | 1 control |
| 3 | Advising Reports | Detail Advising Report | `detailAdvisingReport` | `detail-advising-report.spec.ts` | `main-container`, `frmConfig`, `batch`, `department`, `semester`, `startdate`, `enddate` | 2 controls |
| 4 | Advising Reports | Department Advising Report | `departmentAdvisingReport` | `department-advising-report.spec.ts` | `main-container`, `frmConfig`, `semester`, `department` | 1 control |
| 5 | Advising Reports | Faculty Advising Report | `facultyAdvisingReport` | `faculty-advising-report.spec.ts` | `main-container`, `frmConfig`, `semester`, `faculty` | 1 control |
| 6 | Grade Reports | Final Grade Submission | `finalGradeSubmissionReport` | `final-grade-submission.spec.ts` | `main-container`, `semesterCode`, `department`, `type` | 1 control |
| 7 | Grade Reports | Missing Grade Report | `missingGradeReport` | `missing-grade-report.spec.ts` | `main-container`, `dataTable` | 0 controls |
| 8 | Grade Reports | Probation Report | `probationReport` | `probation-report.spec.ts` | `main-container`, `frmConfig`, `semesterCodeTo`, `semesterCodeFrom`, `program`, `type`, `probation` | 1 control |
| 9 | Grade Reports | CGPA report | `cgpaReport` | `cgpa-report.spec.ts` | `main-container`, `frmConfig`, `batch`, `semester`, `program`, `startCGPA`, `endCGPA` | 2 controls |
| 10 | Grade Reports | Drop report | `dropReport` | `drop-report.spec.ts` | `main-container`, `frmConfig`, `program`, `semester`, `startdate`, `enddate` | 1 control |
| 11 | Grade Reports | Grade Change report | `gradeChangeReport` | `grade-change-report.spec.ts` | `main-container`, `frmConfig`, `program`, `semester`, `startdate`, `enddate` | 1 control |
| 12 | Grade Reports | Chancellor's List | `chancellorsListReport` | `chancellors-list.spec.ts` | `main-container`, `frmConfig`, `semester`, `program` | 1 control |
| 13 | Grade Reports | Dean's List | `deansListReport` | `deans-list.spec.ts` | `main-container`, `frmConfig`, `semester`, `program` | 1 control |
| 14 | Student Reports | Student Report | `studentReport` | `student-report.spec.ts` | `main-container`, `frmConfig`, `semesterCode`, `program`, `type` | 2 controls |
| 15 | Student Reports | Currently Registered Students | `currentlyRegisteredStudentsReport` | `currently-registered-students.spec.ts` | `main-container`, `frmConfig`, `semester`, `department` | 1 control |
| 16 | Student Reports | Course & Section wise Report | `courseSectionWiseReport` | `course-and-section-wise-report.spec.ts` | `main-container`, `frmConfig`, `semesterCode`, `type` | 1 control |
| 17 | Student Reports | Scholarship Report | `scholarshipReport` | `scholarship-report.spec.ts` | `main-container`, `frmConfig`, `batch`, `exam`, `division` | 1 control |
| 18 | Student Reports | Unauthorized Absent Report | `unauthorizedAbsentReport` | `unauthorized-absent-report.spec.ts` | `main-container`, `frmConfig`, `batch`, `department` | 1 control |
| 19 | Student Reports | Foreign Student Report | `foreignStudentReport` | `foreign-student-report.spec.ts` | `main-container`, `frmConfig`, `visa_status`, `from_date`, `to_date`, `foreignstudentreporttable` | 2 controls |
| 20 | Semester Reports | Semester Drop Report | `semesterDropReport` | `semester-drop-report.spec.ts` | `main-container`, `frmConfig`, `studentNumber` | 1 control |
| 21 | Semester Reports | Evaluation Report By Course | `evaluationReportByCourse` | `evaluation-report-by-course.spec.ts` | `main-container`, `semester`, `department`, `courseCode` | 6 controls |
| 22 | Semester Reports | Evaluation Report By Faculty | `evaluationReportByFaculty` | `evaluation-report-by-faculty.spec.ts` | `main-container`, `semester`, `facultyCode` | 3 controls |
| 23 | Semester Reports | Evaluation Report Summary | `evaluationReportSummary` | `evaluation-report-summary.spec.ts` | `main-container`, `fromSemester`, `toSemester`, `facultyCode` | 4 controls |
| 24 | Semester Reports | Room Utilization Report | `roomUtilizationReport` | `room-utilization-report.spec.ts` | `main-container`, `frmConfig`, `semester` | 1 control |
| 25 | Semester Reports | Pending Evaluation Report | `pendingEvaluationReport` | `pending-evaluation-report.spec.ts` | `main-container`, `frmConfig`, `semester`, `department` | 1 control |
| 26 | Semester Reports | Accounts Report | `accountsReport` | `accounts-report.spec.ts` | `main-container`, `frmConfig`, `semester` | 1 control |
| 27 | Semester Reports | Pending Registration Report | `pendingRegistrationReport` | `pending-registration-report.spec.ts` | `main-container`, `frmConfig`, `semester` | 1 control |
| 28 | Semester Reports | Course Capacity Change Report | `courseCapacityChangeReport` | `course-capacity-change-report.spec.ts` | `main-container`, `frmConfig`, `semester` | 3 controls |
| 29 | Semester Reports | Pre-advising Report | `preAdvisingReport` | `pre-advising-report.spec.ts` | `main-container`, `frmConfig`, `semester`, `department` | 1 control |
| 30 | Semester Reports | Advising Restriction Report | `advisingRestrictionReport` | `advising-restriction-report.spec.ts` | `main-container`, `frmConfig`, `courseCode` | 2 controls |
| 31 | User Reports | Access report | `accessReport` | `access-report.spec.ts` | `main-container`, `frmConfig`, `userName`, `ipAddress`, `startdate`, `enddate` | 1 control |
| 32 | User Reports | Online Users | `onlineUsersReport` | `online-users.spec.ts` | `main-container` | 0 controls |
| 33 | User Reports | User History Report | `userHistoryReport` | `user-history-report.spec.ts` | `main-container`, `frmConfig` | 2 controls |
| 34 | Change Report | Change Report | `changeReport` | `change-report.spec.ts` | `main-container`, `dataTable` | 3 controls |
| 35 | Certificate Report | Certificate Print Report | `certificatePrintReport` | `certificate-print-report.spec.ts` | `main-container`, `start_date`, `end_date` | 4 controls |
| 36 | Certificate Report | Certificate Signature Report | `certificateSignatureReport` | `certificate-signature-report.spec.ts` | `main-container`, `signatureReportForm` | 4 controls |
| 37 | Certificate Report | Certificate Distribution Report | `certificateDistributionReport` | `certificate-distribution-report.spec.ts` | `main-container`, `distributioneReportForm`, `certificateType`, `convocation`, `degreeName`, `daterange` | 1 control |
| 38 | Certificate Report | Certificate Cancellation Report | `certificateCancellationReport` | `certificate-cancellation-report.spec.ts` | `main-container`, `TableData` | 5 controls |
| 39 | Convocation Report | Convocation Summary Report | `convocationSummaryReport` | `convocation-summary-report.spec.ts` | `main-container`, `form`, `year`, `convocation` | 2 controls |
| 40 | Convocation Report | Convocation Brochure Report | `convocationBrochureReport` | `convocation-brochure-report.spec.ts` | `main-container`, `form`, `year`, `convocation`, `degreeCode`, `major` | 2 controls |
| 41 | Convocation Report | Valedictorian Report | `valedictorianReport` | `valedictorian-report.spec.ts` | `main-container`, `form`, `year`, `convocation` | 2 controls |
| 42 | Convocation Report | Distinction Report | `distinctionReport` | `distinction-report.spec.ts` | `main-container`, `form`, `year`, `convocation`, `degree`, `distinction` | 1 control |
| 43 | Convocation Report | Degree Analysis Progress Report | `degreeAnalysisProgressReport` | `degree-analysis-progress-report.spec.ts` | `main-container`, `form`, `year`, `convocation` | 1 control |
| 44 | Convocation Report | UGC Report | `ugcReport` | `ugc-report.spec.ts` | `main-container`, `form`, `year`, `convocation` | 2 controls |
| 45 | Convocation Report | Year Wise Serial | `yearWiseSerialReport` | `year-wise-serial.spec.ts` | `main-container`, `year`, `convocation`, `dataTable` | 3 controls |
| 46 | Convocation Report | Degree Application , Website Report | `degreeApplicationWebsiteReport` | `degree-application-website-report.spec.ts` | `main-container`, `form`, `year`, `convocation` | 4 controls |
