import { test as base } from '@playwright/test';
import { AddStudentPage } from '@pages/AddStudentPage';
import { AdmittedStudentsPage } from '@pages/AdmittedStudentsPage';
import { AdvisingConfigPage } from '@pages/AdvisingConfigPage';
import { AddNewSectionPage } from '@pages/advising/AddNewSectionPage';
import { AdvisingSchedulePage } from '@pages/advising/AdvisingSchedulePage';
import { AdvisingSlipPrintPage } from '@pages/advising/AdvisingSlipPrintPage';
import { AdvisingUsersPrivilegePage } from '@pages/advising/AdvisingUsersPrivilegePage';
import { CourseReservationPage } from '@pages/advising/CourseReservationPage';
import { CoursesByFacultyPage } from '@pages/advising/CoursesByFacultyPage';
import { CurrentOfferedCoursesPage } from '@pages/advising/CurrentOfferedCoursesPage';
import { DetailsCourseOfferingPage } from '@pages/advising/DetailsCourseOfferingPage';
import { GenerateStudentPasswordPage } from '@pages/advising/GenerateStudentPasswordPage';
import { ImportAdvisingSchedulePage } from '@pages/advising/ImportAdvisingSchedulePage';
import { PreAdvisingSlipPrintPage } from '@pages/advising/PreAdvisingSlipPrintPage';
import { ProbationManagementPage } from '@pages/advising/ProbationManagementPage';
import { SectionCancellationPage } from '@pages/advising/SectionCancellationPage';
import { SectionCapacityChangePage } from '@pages/advising/SectionCapacityChangePage';
import { SectionFacultyChangePage } from '@pages/advising/SectionFacultyChangePage';
import { SectionRoomChangePage } from '@pages/advising/SectionRoomChangePage';
import { SectionSeatCapacityPage } from '@pages/advising/SectionSeatCapacityPage';
import { SetupDeptCourseOfferingPage } from '@pages/advising/SetupDeptCourseOfferingPage';
import { StudentAdvisingRecordsPage } from '@pages/advising/StudentAdvisingRecordsPage';
import { StudentEnrollmentListPage } from '@pages/advising/StudentEnrollmentListPage';
import { ViewAdvisingSchedulePage } from '@pages/advising/ViewAdvisingSchedulePage';
import { AddNewSemesterPage } from '@pages/semester/AddNewSemesterPage';
import { AllSemestersPage } from '@pages/semester/AllSemestersPage';
import { BarCodeReaderPage } from '@pages/semester/BarCodeReaderPage';
import { CourseOfferSetupPage } from '@pages/semester/CourseOfferSetupPage';
import { DepartmentwiseRoomAllocationPage } from '@pages/semester/DepartmentwiseRoomAllocationPage';
import { ExamStatusChangePage } from '@pages/semester/ExamStatusChangePage';
import { FinalExamPage } from '@pages/semester/FinalExamPage';
import { PendingRegistrationPage } from '@pages/semester/PendingRegistrationPage';
import { PreAdvisingPage } from '@pages/semester/PreAdvisingPage';
import { AddNewDegreePage } from '@pages/curriculum/AddNewDegreePage';
import { AddNewDepartmentsPage } from '@pages/curriculum/AddNewDepartmentsPage';
import { CoursesPage } from '@pages/curriculum/CoursesPage';
import { DegreesPage } from '@pages/curriculum/DegreesPage';
import { DepartmentsPage } from '@pages/curriculum/DepartmentsPage';
import { DepartmentwiseCourseFeesPage } from '@pages/curriculum/DepartmentwiseCourseFeesPage';
import { FeesManagementPage } from '@pages/curriculum/FeesManagementPage';
import { PrerequisiteCoursesPage } from '@pages/curriculum/PrerequisiteCoursesPage';
import { SetupNewCurriculumPage } from '@pages/curriculum/SetupNewCurriculumPage';
import { ViewExistingCurriculumPage } from '@pages/curriculum/ViewExistingCurriculumPage';
import { DownloadBillingPage } from '@pages/billing/DownloadBillingPage';
import { FinancialAidPage } from '@pages/billing/FinancialAidPage';
import { FinancialAidPostingPage } from '@pages/billing/FinancialAidPostingPage';
import { FinancialAidReportPage } from '@pages/billing/FinancialAidReportPage';
import { ViewBillingPage } from '@pages/billing/ViewBillingPage';
import { RoomSchedulePage } from '@pages/semester/RoomSchedulePage';
import { RoomSettingsPage } from '@pages/semester/RoomSettingsPage';
import { SemesterDropPage } from '@pages/semester/SemesterDropPage';
import { DashboardPage } from '@pages/DashboardPage';
import { ForeignStudentsPage } from '@pages/ForeignStudentsPage';
import { GraduatesPage } from '@pages/GraduatesPage';
import { LoginPage } from '@pages/LoginPage';
import { StudentsPage } from '@pages/StudentsPage';
import { ImportNewStudentsPage } from '@pages/students/ImportNewStudentsPage';
import { ImportGraduateStudentsPage } from '@pages/students/ImportGraduateStudentsPage';
import { ImportCourseWaiversPage } from '@pages/students/ImportCourseWaiversPage';
import { ImportPreAdvisedCoursesPage } from '@pages/students/ImportPreAdvisedCoursesPage';
import { StudentCourseAnalysisPage } from '@pages/students/StudentCourseAnalysisPage';
import { ImportStudentFromAdmissionServerPage } from '@pages/students/ImportStudentFromAdmissionServerPage';
import { ClassAttendancePage } from '@pages/students/ClassAttendancePage';
import { ConvocationImageUploadPage } from '@pages/students/ConvocationImageUploadPage';
import { AdvisingStatusReportPage } from '@pages/reports/AdvisingStatusReportPage';
import { ProgramWiseAdvisingReportPage } from '@pages/reports/ProgramWiseAdvisingReportPage';
import { DetailAdvisingReportPage } from '@pages/reports/DetailAdvisingReportPage';
import { DepartmentAdvisingReportPage } from '@pages/reports/DepartmentAdvisingReportPage';
import { FacultyAdvisingReportPage } from '@pages/reports/FacultyAdvisingReportPage';
import { FinalGradeSubmissionReportPage } from '@pages/reports/FinalGradeSubmissionReportPage';
import { MissingGradeReportPage } from '@pages/reports/MissingGradeReportPage';
import { ProbationReportPage } from '@pages/reports/ProbationReportPage';
import { CgpaReportPage } from '@pages/reports/CgpaReportPage';
import { DropReportPage } from '@pages/reports/DropReportPage';
import { GradeChangeReportPage } from '@pages/reports/GradeChangeReportPage';
import { ChancellorsListReportPage } from '@pages/reports/ChancellorsListReportPage';
import { DeansListReportPage } from '@pages/reports/DeansListReportPage';
import { StudentReportPage } from '@pages/reports/StudentReportPage';
import { CurrentlyRegisteredStudentsReportPage } from '@pages/reports/CurrentlyRegisteredStudentsReportPage';
import { CourseSectionWiseReportPage } from '@pages/reports/CourseSectionWiseReportPage';
import { ScholarshipReportPage } from '@pages/reports/ScholarshipReportPage';
import { UnauthorizedAbsentReportPage } from '@pages/reports/UnauthorizedAbsentReportPage';
import { ForeignStudentReportPage } from '@pages/reports/ForeignStudentReportPage';
import { SemesterDropReportPage } from '@pages/reports/SemesterDropReportPage';
import { EvaluationReportByCoursePage } from '@pages/reports/EvaluationReportByCoursePage';
import { EvaluationReportByFacultyPage } from '@pages/reports/EvaluationReportByFacultyPage';
import { EvaluationReportSummaryPage } from '@pages/reports/EvaluationReportSummaryPage';
import { RoomUtilizationReportPage } from '@pages/reports/RoomUtilizationReportPage';
import { PendingEvaluationReportPage } from '@pages/reports/PendingEvaluationReportPage';
import { AccountsReportPage } from '@pages/reports/AccountsReportPage';
import { PendingRegistrationReportPage } from '@pages/reports/PendingRegistrationReportPage';
import { CourseCapacityChangeReportPage } from '@pages/reports/CourseCapacityChangeReportPage';
import { PreAdvisingReportPage } from '@pages/reports/PreAdvisingReportPage';
import { AdvisingRestrictionReportPage } from '@pages/reports/AdvisingRestrictionReportPage';
import { AccessReportPage } from '@pages/reports/AccessReportPage';
import { OnlineUsersReportPage } from '@pages/reports/OnlineUsersReportPage';
import { UserHistoryReportPage } from '@pages/reports/UserHistoryReportPage';
import { ChangeReportPage } from '@pages/reports/ChangeReportPage';
import { CertificatePrintReportPage } from '@pages/reports/CertificatePrintReportPage';
import { CertificateSignatureReportPage } from '@pages/reports/CertificateSignatureReportPage';
import { CertificateDistributionReportPage } from '@pages/reports/CertificateDistributionReportPage';
import { CertificateCancellationReportPage } from '@pages/reports/CertificateCancellationReportPage';
import { ConvocationSummaryReportPage } from '@pages/reports/ConvocationSummaryReportPage';
import { ConvocationBrochureReportPage } from '@pages/reports/ConvocationBrochureReportPage';
import { ValedictorianReportPage } from '@pages/reports/ValedictorianReportPage';
import { DistinctionReportPage } from '@pages/reports/DistinctionReportPage';
import { DegreeAnalysisProgressReportPage } from '@pages/reports/DegreeAnalysisProgressReportPage';
import { UgcReportPage } from '@pages/reports/UgcReportPage';
import { YearWiseSerialReportPage } from '@pages/reports/YearWiseSerialReportPage';
import { DegreeApplicationWebsiteReportPage } from '@pages/reports/DegreeApplicationWebsiteReportPage';
import { EnterGradePage } from '@pages/grades/EnterGradePage';
import { EditGradePage } from '@pages/grades/EditGradePage';
import { GradeSheetsPage } from '@pages/grades/GradeSheetsPage';
import { TranscriptEditPage } from '@pages/grades/TranscriptEditPage';
import { OfficialTranscriptPage } from '@pages/transcripts/OfficialTranscriptPage';
import { UnofficialTranscriptPage } from '@pages/transcripts/UnofficialTranscriptPage';
import { RegistrarTranscriptPage } from '@pages/transcripts/RegistrarTranscriptPage';
import { GeneralTranscriptPage } from '@pages/transcripts/GeneralTranscriptPage';
import { TranscriptForParentsPage } from '@pages/transcripts/TranscriptForParentsPage';
import { FinancialAidTranscriptPage } from '@pages/transcripts/FinancialAidTranscriptPage';
import { TranscriptForAnalysisPage } from '@pages/transcripts/TranscriptForAnalysisPage';
import { TranscriptEnvelopePage } from '@pages/transcripts/TranscriptEnvelopePage';
import { RoomsPage } from '@pages/others/RoomsPage';
import { RoomBookingPage } from '@pages/others/RoomBookingPage';
import { FacultyListPage } from '@pages/others/FacultyListPage';
import { AddFacultyPage } from '@pages/others/AddFacultyPage';
import { UserGroupsPage } from '@pages/others/UserGroupsPage';
import { UsersPage } from '@pages/others/UsersPage';
import { TimeslotsPage } from '@pages/others/TimeslotsPage';
import { ImportLibraryDefaulterPage } from '@pages/others/ImportLibraryDefaulterPage';
import { ViewLibraryDefaultersPage } from '@pages/others/ViewLibraryDefaultersPage';
import { ParentLetterPage } from '@pages/others/ParentLetterPage';
import { ManualEvaluationPage } from '@pages/others/ManualEvaluationPage';
import { ParentAddressLabelPage } from '@pages/others/ParentAddressLabelPage';
import { ImportUserEmailPage } from '@pages/others/ImportUserEmailPage';
import { ExportDatabasePage } from '@pages/others/ExportDatabasePage';
import { ChangeRecordsPage } from '@pages/others/ChangeRecordsPage';
import { MeetingSchedulerPage } from '@pages/others/MeetingSchedulerPage';
import { StudentStatusDetailPage } from '@pages/others/StudentStatusDetailPage';
import { FacultyEmailRequestPage } from '@pages/others/FacultyEmailRequestPage';
import { FacultyEmailReportPage } from '@pages/others/FacultyEmailReportPage';
import { BusServicePage } from '@pages/others/BusServicePage';
import { PrintCertificatePage } from '@pages/exam-control/PrintCertificatePage';
import { CancelPrintedCertificatePage } from '@pages/exam-control/CancelPrintedCertificatePage';
import { DegreeApplicantPage } from '@pages/exam-control/DegreeApplicantPage';
import { GraduateApprovalPage } from '@pages/exam-control/GraduateApprovalPage';
import { ConvocationMeetingSetupPage } from '@pages/exam-control/ConvocationMeetingSetupPage';
import { ConvocationSettingsPage } from '@pages/exam-control/ConvocationSettingsPage';
import { ConvocationYearPage } from '@pages/exam-control/ConvocationYearPage';

export interface PageFixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  studentsPage: StudentsPage;
  foreignStudentsPage: ForeignStudentsPage;
  addStudentPage: AddStudentPage;
  graduatesPage: GraduatesPage;
  admittedStudentsPage: AdmittedStudentsPage;
  importNewStudentsPage: ImportNewStudentsPage;
  importGraduateStudentsPage: ImportGraduateStudentsPage;
  importCourseWaiversPage: ImportCourseWaiversPage;
  importPreAdvisedCoursesPage: ImportPreAdvisedCoursesPage;
  studentCourseAnalysisPage: StudentCourseAnalysisPage;
  importStudentFromAdmissionServerPage: ImportStudentFromAdmissionServerPage;
  classAttendancePage: ClassAttendancePage;
  convocationImageUploadPage: ConvocationImageUploadPage;
  advisingConfigPage: AdvisingConfigPage;
  generateStudentPasswordPage: GenerateStudentPasswordPage;
  advisingSchedulePage: AdvisingSchedulePage;
  importAdvisingSchedulePage: ImportAdvisingSchedulePage;
  viewAdvisingSchedulePage: ViewAdvisingSchedulePage;
  advisingSlipPrintPage: AdvisingSlipPrintPage;
  preAdvisingSlipPrintPage: PreAdvisingSlipPrintPage;
  addNewSectionPage: AddNewSectionPage;
  currentOfferedCoursesPage: CurrentOfferedCoursesPage;
  studentAdvisingRecordsPage: StudentAdvisingRecordsPage;
  studentEnrollmentListPage: StudentEnrollmentListPage;
  detailsCourseOfferingPage: DetailsCourseOfferingPage;
  coursesByFacultyPage: CoursesByFacultyPage;
  sectionCancellationPage: SectionCancellationPage;
  sectionFacultyChangePage: SectionFacultyChangePage;
  sectionRoomChangePage: SectionRoomChangePage;
  sectionSeatCapacityPage: SectionSeatCapacityPage;
  courseReservationPage: CourseReservationPage;
  probationManagementPage: ProbationManagementPage;
  sectionCapacityChangePage: SectionCapacityChangePage;
  advisingUsersPrivilegePage: AdvisingUsersPrivilegePage;
  setupDeptCourseOfferingPage: SetupDeptCourseOfferingPage;
  allSemestersPage: AllSemestersPage;
  addNewSemesterPage: AddNewSemesterPage;
  roomSettingsPage: RoomSettingsPage;
  departmentwiseRoomAllocationPage: DepartmentwiseRoomAllocationPage;
  courseOfferSetupPage: CourseOfferSetupPage;
  roomSchedulePage: RoomSchedulePage;
  semesterDropPage: SemesterDropPage;
  pendingRegistrationPage: PendingRegistrationPage;
  finalExamPage: FinalExamPage;
  barCodeReaderPage: BarCodeReaderPage;
  preAdvisingPage: PreAdvisingPage;
  examStatusChangePage: ExamStatusChangePage;
  coursesPage: CoursesPage;
  departmentsPage: DepartmentsPage;
  addNewDepartmentsPage: AddNewDepartmentsPage;
  degreesPage: DegreesPage;
  addNewDegreePage: AddNewDegreePage;
  feesManagementPage: FeesManagementPage;
  departmentwiseCourseFeesPage: DepartmentwiseCourseFeesPage;
  prerequisiteCoursesPage: PrerequisiteCoursesPage;
  setupNewCurriculumPage: SetupNewCurriculumPage;
  viewExistingCurriculumPage: ViewExistingCurriculumPage;
  viewBillingPage: ViewBillingPage;
  downloadBillingPage: DownloadBillingPage;
  financialAidPage: FinancialAidPage;
  financialAidReportPage: FinancialAidReportPage;
  financialAidPostingPage: FinancialAidPostingPage;
  advisingStatusReportPage: AdvisingStatusReportPage;
  programWiseAdvisingReportPage: ProgramWiseAdvisingReportPage;
  detailAdvisingReportPage: DetailAdvisingReportPage;
  departmentAdvisingReportPage: DepartmentAdvisingReportPage;
  facultyAdvisingReportPage: FacultyAdvisingReportPage;
  finalGradeSubmissionReportPage: FinalGradeSubmissionReportPage;
  missingGradeReportPage: MissingGradeReportPage;
  probationReportPage: ProbationReportPage;
  cgpaReportPage: CgpaReportPage;
  dropReportPage: DropReportPage;
  gradeChangeReportPage: GradeChangeReportPage;
  chancellorsListReportPage: ChancellorsListReportPage;
  deansListReportPage: DeansListReportPage;
  studentReportPage: StudentReportPage;
  currentlyRegisteredStudentsReportPage: CurrentlyRegisteredStudentsReportPage;
  courseSectionWiseReportPage: CourseSectionWiseReportPage;
  scholarshipReportPage: ScholarshipReportPage;
  unauthorizedAbsentReportPage: UnauthorizedAbsentReportPage;
  foreignStudentReportPage: ForeignStudentReportPage;
  semesterDropReportPage: SemesterDropReportPage;
  evaluationReportByCoursePage: EvaluationReportByCoursePage;
  evaluationReportByFacultyPage: EvaluationReportByFacultyPage;
  evaluationReportSummaryPage: EvaluationReportSummaryPage;
  roomUtilizationReportPage: RoomUtilizationReportPage;
  pendingEvaluationReportPage: PendingEvaluationReportPage;
  accountsReportPage: AccountsReportPage;
  pendingRegistrationReportPage: PendingRegistrationReportPage;
  courseCapacityChangeReportPage: CourseCapacityChangeReportPage;
  preAdvisingReportPage: PreAdvisingReportPage;
  advisingRestrictionReportPage: AdvisingRestrictionReportPage;
  accessReportPage: AccessReportPage;
  onlineUsersReportPage: OnlineUsersReportPage;
  userHistoryReportPage: UserHistoryReportPage;
  changeReportPage: ChangeReportPage;
  certificatePrintReportPage: CertificatePrintReportPage;
  certificateSignatureReportPage: CertificateSignatureReportPage;
  certificateDistributionReportPage: CertificateDistributionReportPage;
  certificateCancellationReportPage: CertificateCancellationReportPage;
  convocationSummaryReportPage: ConvocationSummaryReportPage;
  convocationBrochureReportPage: ConvocationBrochureReportPage;
  valedictorianReportPage: ValedictorianReportPage;
  distinctionReportPage: DistinctionReportPage;
  degreeAnalysisProgressReportPage: DegreeAnalysisProgressReportPage;
  ugcReportPage: UgcReportPage;
  yearWiseSerialReportPage: YearWiseSerialReportPage;
  degreeApplicationWebsiteReportPage: DegreeApplicationWebsiteReportPage;
  roomsPage: RoomsPage;
  roomBookingPage: RoomBookingPage;
  facultyListPage: FacultyListPage;
  addFacultyPage: AddFacultyPage;
  userGroupsPage: UserGroupsPage;
  usersPage: UsersPage;
  timeslotsPage: TimeslotsPage;
  importLibraryDefaulterPage: ImportLibraryDefaulterPage;
  viewLibraryDefaultersPage: ViewLibraryDefaultersPage;
  parentLetterPage: ParentLetterPage;
  manualEvaluationPage: ManualEvaluationPage;
  parentAddressLabelPage: ParentAddressLabelPage;
  importUserEmailPage: ImportUserEmailPage;
  exportDatabasePage: ExportDatabasePage;
  changeRecordsPage: ChangeRecordsPage;
  meetingSchedulerPage: MeetingSchedulerPage;
  studentStatusDetailPage: StudentStatusDetailPage;
  facultyEmailRequestPage: FacultyEmailRequestPage;
  facultyEmailReportPage: FacultyEmailReportPage;
  busServicePage: BusServicePage;
  enterGradePage: EnterGradePage;
  editGradePage: EditGradePage;
  gradeSheetsPage: GradeSheetsPage;
  transcriptEditPage: TranscriptEditPage;
  officialTranscriptPage: OfficialTranscriptPage;
  unofficialTranscriptPage: UnofficialTranscriptPage;
  registrarTranscriptPage: RegistrarTranscriptPage;
  generalTranscriptPage: GeneralTranscriptPage;
  transcriptForParentsPage: TranscriptForParentsPage;
  financialAidTranscriptPage: FinancialAidTranscriptPage;
  transcriptForAnalysisPage: TranscriptForAnalysisPage;
  transcriptEnvelopePage: TranscriptEnvelopePage;
  printCertificatePage: PrintCertificatePage;
  cancelPrintedCertificatePage: CancelPrintedCertificatePage;
  degreeApplicantPage: DegreeApplicantPage;
  graduateApprovalPage: GraduateApprovalPage;
  convocationMeetingSetupPage: ConvocationMeetingSetupPage;
  convocationSettingsPage: ConvocationSettingsPage;
  convocationYearPage: ConvocationYearPage;
}

export const pagesTest = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  studentsPage: async ({ page }, use) => {
    await use(new StudentsPage(page));
  },
  foreignStudentsPage: async ({ page }, use) => {
    await use(new ForeignStudentsPage(page));
  },
  addStudentPage: async ({ page }, use) => {
    await use(new AddStudentPage(page));
  },
  graduatesPage: async ({ page }, use) => {
    await use(new GraduatesPage(page));
  },
  admittedStudentsPage: async ({ page }, use) => {
    await use(new AdmittedStudentsPage(page));
  },
  importNewStudentsPage: async ({ page }, use) => {
    await use(new ImportNewStudentsPage(page));
  },
  importGraduateStudentsPage: async ({ page }, use) => {
    await use(new ImportGraduateStudentsPage(page));
  },
  importCourseWaiversPage: async ({ page }, use) => {
    await use(new ImportCourseWaiversPage(page));
  },
  importPreAdvisedCoursesPage: async ({ page }, use) => {
    await use(new ImportPreAdvisedCoursesPage(page));
  },
  studentCourseAnalysisPage: async ({ page }, use) => {
    await use(new StudentCourseAnalysisPage(page));
  },
  importStudentFromAdmissionServerPage: async ({ page }, use) => {
    await use(new ImportStudentFromAdmissionServerPage(page));
  },
  classAttendancePage: async ({ page }, use) => {
    await use(new ClassAttendancePage(page));
  },
  convocationImageUploadPage: async ({ page }, use) => {
    await use(new ConvocationImageUploadPage(page));
  },
  advisingConfigPage: async ({ page }, use) => {
    await use(new AdvisingConfigPage(page));
  },
  generateStudentPasswordPage: async ({ page }, use) => {
    await use(new GenerateStudentPasswordPage(page));
  },
  advisingSchedulePage: async ({ page }, use) => {
    await use(new AdvisingSchedulePage(page));
  },
  importAdvisingSchedulePage: async ({ page }, use) => {
    await use(new ImportAdvisingSchedulePage(page));
  },
  viewAdvisingSchedulePage: async ({ page }, use) => {
    await use(new ViewAdvisingSchedulePage(page));
  },
  advisingSlipPrintPage: async ({ page }, use) => {
    await use(new AdvisingSlipPrintPage(page));
  },
  preAdvisingSlipPrintPage: async ({ page }, use) => {
    await use(new PreAdvisingSlipPrintPage(page));
  },
  addNewSectionPage: async ({ page }, use) => {
    await use(new AddNewSectionPage(page));
  },
  currentOfferedCoursesPage: async ({ page }, use) => {
    await use(new CurrentOfferedCoursesPage(page));
  },
  studentAdvisingRecordsPage: async ({ page }, use) => {
    await use(new StudentAdvisingRecordsPage(page));
  },
  studentEnrollmentListPage: async ({ page }, use) => {
    await use(new StudentEnrollmentListPage(page));
  },
  detailsCourseOfferingPage: async ({ page }, use) => {
    await use(new DetailsCourseOfferingPage(page));
  },
  coursesByFacultyPage: async ({ page }, use) => {
    await use(new CoursesByFacultyPage(page));
  },
  sectionCancellationPage: async ({ page }, use) => {
    await use(new SectionCancellationPage(page));
  },
  sectionFacultyChangePage: async ({ page }, use) => {
    await use(new SectionFacultyChangePage(page));
  },
  sectionRoomChangePage: async ({ page }, use) => {
    await use(new SectionRoomChangePage(page));
  },
  sectionSeatCapacityPage: async ({ page }, use) => {
    await use(new SectionSeatCapacityPage(page));
  },
  courseReservationPage: async ({ page }, use) => {
    await use(new CourseReservationPage(page));
  },
  probationManagementPage: async ({ page }, use) => {
    await use(new ProbationManagementPage(page));
  },
  sectionCapacityChangePage: async ({ page }, use) => {
    await use(new SectionCapacityChangePage(page));
  },
  advisingUsersPrivilegePage: async ({ page }, use) => {
    await use(new AdvisingUsersPrivilegePage(page));
  },
  setupDeptCourseOfferingPage: async ({ page }, use) => {
    await use(new SetupDeptCourseOfferingPage(page));
  },
  allSemestersPage: async ({ page }, use) => {
    await use(new AllSemestersPage(page));
  },
  addNewSemesterPage: async ({ page }, use) => {
    await use(new AddNewSemesterPage(page));
  },
  roomSettingsPage: async ({ page }, use) => {
    await use(new RoomSettingsPage(page));
  },
  departmentwiseRoomAllocationPage: async ({ page }, use) => {
    await use(new DepartmentwiseRoomAllocationPage(page));
  },
  courseOfferSetupPage: async ({ page }, use) => {
    await use(new CourseOfferSetupPage(page));
  },
  roomSchedulePage: async ({ page }, use) => {
    await use(new RoomSchedulePage(page));
  },
  semesterDropPage: async ({ page }, use) => {
    await use(new SemesterDropPage(page));
  },
  pendingRegistrationPage: async ({ page }, use) => {
    await use(new PendingRegistrationPage(page));
  },
  finalExamPage: async ({ page }, use) => {
    await use(new FinalExamPage(page));
  },
  barCodeReaderPage: async ({ page }, use) => {
    await use(new BarCodeReaderPage(page));
  },
  preAdvisingPage: async ({ page }, use) => {
    await use(new PreAdvisingPage(page));
  },
  examStatusChangePage: async ({ page }, use) => {
    await use(new ExamStatusChangePage(page));
  },
  coursesPage: async ({ page }, use) => {
    await use(new CoursesPage(page));
  },
  departmentsPage: async ({ page }, use) => {
    await use(new DepartmentsPage(page));
  },
  addNewDepartmentsPage: async ({ page }, use) => {
    await use(new AddNewDepartmentsPage(page));
  },
  degreesPage: async ({ page }, use) => {
    await use(new DegreesPage(page));
  },
  addNewDegreePage: async ({ page }, use) => {
    await use(new AddNewDegreePage(page));
  },
  feesManagementPage: async ({ page }, use) => {
    await use(new FeesManagementPage(page));
  },
  departmentwiseCourseFeesPage: async ({ page }, use) => {
    await use(new DepartmentwiseCourseFeesPage(page));
  },
  prerequisiteCoursesPage: async ({ page }, use) => {
    await use(new PrerequisiteCoursesPage(page));
  },
  setupNewCurriculumPage: async ({ page }, use) => {
    await use(new SetupNewCurriculumPage(page));
  },
  viewExistingCurriculumPage: async ({ page }, use) => {
    await use(new ViewExistingCurriculumPage(page));
  },
  viewBillingPage: async ({ page }, use) => {
    await use(new ViewBillingPage(page));
  },
  downloadBillingPage: async ({ page }, use) => {
    await use(new DownloadBillingPage(page));
  },
  financialAidPage: async ({ page }, use) => {
    await use(new FinancialAidPage(page));
  },
  financialAidReportPage: async ({ page }, use) => {
    await use(new FinancialAidReportPage(page));
  },
  financialAidPostingPage: async ({ page }, use) => {
    await use(new FinancialAidPostingPage(page));
  },
  advisingStatusReportPage: async ({ page }, use) => {
    await use(new AdvisingStatusReportPage(page));
  },
  programWiseAdvisingReportPage: async ({ page }, use) => {
    await use(new ProgramWiseAdvisingReportPage(page));
  },
  detailAdvisingReportPage: async ({ page }, use) => {
    await use(new DetailAdvisingReportPage(page));
  },
  departmentAdvisingReportPage: async ({ page }, use) => {
    await use(new DepartmentAdvisingReportPage(page));
  },
  facultyAdvisingReportPage: async ({ page }, use) => {
    await use(new FacultyAdvisingReportPage(page));
  },
  finalGradeSubmissionReportPage: async ({ page }, use) => {
    await use(new FinalGradeSubmissionReportPage(page));
  },
  missingGradeReportPage: async ({ page }, use) => {
    await use(new MissingGradeReportPage(page));
  },
  probationReportPage: async ({ page }, use) => {
    await use(new ProbationReportPage(page));
  },
  cgpaReportPage: async ({ page }, use) => {
    await use(new CgpaReportPage(page));
  },
  dropReportPage: async ({ page }, use) => {
    await use(new DropReportPage(page));
  },
  gradeChangeReportPage: async ({ page }, use) => {
    await use(new GradeChangeReportPage(page));
  },
  chancellorsListReportPage: async ({ page }, use) => {
    await use(new ChancellorsListReportPage(page));
  },
  deansListReportPage: async ({ page }, use) => {
    await use(new DeansListReportPage(page));
  },
  studentReportPage: async ({ page }, use) => {
    await use(new StudentReportPage(page));
  },
  currentlyRegisteredStudentsReportPage: async ({ page }, use) => {
    await use(new CurrentlyRegisteredStudentsReportPage(page));
  },
  courseSectionWiseReportPage: async ({ page }, use) => {
    await use(new CourseSectionWiseReportPage(page));
  },
  scholarshipReportPage: async ({ page }, use) => {
    await use(new ScholarshipReportPage(page));
  },
  unauthorizedAbsentReportPage: async ({ page }, use) => {
    await use(new UnauthorizedAbsentReportPage(page));
  },
  foreignStudentReportPage: async ({ page }, use) => {
    await use(new ForeignStudentReportPage(page));
  },
  semesterDropReportPage: async ({ page }, use) => {
    await use(new SemesterDropReportPage(page));
  },
  evaluationReportByCoursePage: async ({ page }, use) => {
    await use(new EvaluationReportByCoursePage(page));
  },
  evaluationReportByFacultyPage: async ({ page }, use) => {
    await use(new EvaluationReportByFacultyPage(page));
  },
  evaluationReportSummaryPage: async ({ page }, use) => {
    await use(new EvaluationReportSummaryPage(page));
  },
  roomUtilizationReportPage: async ({ page }, use) => {
    await use(new RoomUtilizationReportPage(page));
  },
  pendingEvaluationReportPage: async ({ page }, use) => {
    await use(new PendingEvaluationReportPage(page));
  },
  accountsReportPage: async ({ page }, use) => {
    await use(new AccountsReportPage(page));
  },
  pendingRegistrationReportPage: async ({ page }, use) => {
    await use(new PendingRegistrationReportPage(page));
  },
  courseCapacityChangeReportPage: async ({ page }, use) => {
    await use(new CourseCapacityChangeReportPage(page));
  },
  preAdvisingReportPage: async ({ page }, use) => {
    await use(new PreAdvisingReportPage(page));
  },
  advisingRestrictionReportPage: async ({ page }, use) => {
    await use(new AdvisingRestrictionReportPage(page));
  },
  accessReportPage: async ({ page }, use) => {
    await use(new AccessReportPage(page));
  },
  onlineUsersReportPage: async ({ page }, use) => {
    await use(new OnlineUsersReportPage(page));
  },
  userHistoryReportPage: async ({ page }, use) => {
    await use(new UserHistoryReportPage(page));
  },
  changeReportPage: async ({ page }, use) => {
    await use(new ChangeReportPage(page));
  },
  certificatePrintReportPage: async ({ page }, use) => {
    await use(new CertificatePrintReportPage(page));
  },
  certificateSignatureReportPage: async ({ page }, use) => {
    await use(new CertificateSignatureReportPage(page));
  },
  certificateDistributionReportPage: async ({ page }, use) => {
    await use(new CertificateDistributionReportPage(page));
  },
  certificateCancellationReportPage: async ({ page }, use) => {
    await use(new CertificateCancellationReportPage(page));
  },
  convocationSummaryReportPage: async ({ page }, use) => {
    await use(new ConvocationSummaryReportPage(page));
  },
  convocationBrochureReportPage: async ({ page }, use) => {
    await use(new ConvocationBrochureReportPage(page));
  },
  valedictorianReportPage: async ({ page }, use) => {
    await use(new ValedictorianReportPage(page));
  },
  distinctionReportPage: async ({ page }, use) => {
    await use(new DistinctionReportPage(page));
  },
  degreeAnalysisProgressReportPage: async ({ page }, use) => {
    await use(new DegreeAnalysisProgressReportPage(page));
  },
  ugcReportPage: async ({ page }, use) => {
    await use(new UgcReportPage(page));
  },
  yearWiseSerialReportPage: async ({ page }, use) => {
    await use(new YearWiseSerialReportPage(page));
  },
  degreeApplicationWebsiteReportPage: async ({ page }, use) => {
    await use(new DegreeApplicationWebsiteReportPage(page));
  },
  roomsPage: async ({ page }, use) => {
    await use(new RoomsPage(page));
  },
  roomBookingPage: async ({ page }, use) => {
    await use(new RoomBookingPage(page));
  },
  facultyListPage: async ({ page }, use) => {
    await use(new FacultyListPage(page));
  },
  addFacultyPage: async ({ page }, use) => {
    await use(new AddFacultyPage(page));
  },
  userGroupsPage: async ({ page }, use) => {
    await use(new UserGroupsPage(page));
  },
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },
  timeslotsPage: async ({ page }, use) => {
    await use(new TimeslotsPage(page));
  },
  importLibraryDefaulterPage: async ({ page }, use) => {
    await use(new ImportLibraryDefaulterPage(page));
  },
  viewLibraryDefaultersPage: async ({ page }, use) => {
    await use(new ViewLibraryDefaultersPage(page));
  },
  parentLetterPage: async ({ page }, use) => {
    await use(new ParentLetterPage(page));
  },
  manualEvaluationPage: async ({ page }, use) => {
    await use(new ManualEvaluationPage(page));
  },
  parentAddressLabelPage: async ({ page }, use) => {
    await use(new ParentAddressLabelPage(page));
  },
  importUserEmailPage: async ({ page }, use) => {
    await use(new ImportUserEmailPage(page));
  },
  exportDatabasePage: async ({ page }, use) => {
    await use(new ExportDatabasePage(page));
  },
  changeRecordsPage: async ({ page }, use) => {
    await use(new ChangeRecordsPage(page));
  },
  meetingSchedulerPage: async ({ page }, use) => {
    await use(new MeetingSchedulerPage(page));
  },
  studentStatusDetailPage: async ({ page }, use) => {
    await use(new StudentStatusDetailPage(page));
  },
  facultyEmailRequestPage: async ({ page }, use) => {
    await use(new FacultyEmailRequestPage(page));
  },
  facultyEmailReportPage: async ({ page }, use) => {
    await use(new FacultyEmailReportPage(page));
  },
  busServicePage: async ({ page }, use) => {
    await use(new BusServicePage(page));
  },
  enterGradePage: async ({ page }, use) => {
    await use(new EnterGradePage(page));
  },
  editGradePage: async ({ page }, use) => {
    await use(new EditGradePage(page));
  },
  gradeSheetsPage: async ({ page }, use) => {
    await use(new GradeSheetsPage(page));
  },
  transcriptEditPage: async ({ page }, use) => {
    await use(new TranscriptEditPage(page));
  },
  officialTranscriptPage: async ({ page }, use) => {
    await use(new OfficialTranscriptPage(page));
  },
  unofficialTranscriptPage: async ({ page }, use) => {
    await use(new UnofficialTranscriptPage(page));
  },
  registrarTranscriptPage: async ({ page }, use) => {
    await use(new RegistrarTranscriptPage(page));
  },
  generalTranscriptPage: async ({ page }, use) => {
    await use(new GeneralTranscriptPage(page));
  },
  transcriptForParentsPage: async ({ page }, use) => {
    await use(new TranscriptForParentsPage(page));
  },
  financialAidTranscriptPage: async ({ page }, use) => {
    await use(new FinancialAidTranscriptPage(page));
  },
  transcriptForAnalysisPage: async ({ page }, use) => {
    await use(new TranscriptForAnalysisPage(page));
  },
  transcriptEnvelopePage: async ({ page }, use) => {
    await use(new TranscriptEnvelopePage(page));
  },
  printCertificatePage: async ({ page }, use) => {
    await use(new PrintCertificatePage(page));
  },
  cancelPrintedCertificatePage: async ({ page }, use) => {
    await use(new CancelPrintedCertificatePage(page));
  },
  degreeApplicantPage: async ({ page }, use) => {
    await use(new DegreeApplicantPage(page));
  },
  graduateApprovalPage: async ({ page }, use) => {
    await use(new GraduateApprovalPage(page));
  },
  convocationMeetingSetupPage: async ({ page }, use) => {
    await use(new ConvocationMeetingSetupPage(page));
  },
  convocationSettingsPage: async ({ page }, use) => {
    await use(new ConvocationSettingsPage(page));
  },
  convocationYearPage: async ({ page }, use) => {
    await use(new ConvocationYearPage(page));
  },
});
