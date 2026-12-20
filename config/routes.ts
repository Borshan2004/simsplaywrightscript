import { env } from './env';

export const ROUTES = {
  home: 'common/home',
  login: 'common/login',
  logout: 'common/logout',
  dashboard: 'common/registrarDashboard',
  advising: 'common/advising',
  changePassword: 'common/changepass',
  changeContactInfo: 'common/changeContactInfo',
  students: 'students',
  foreignStudents: 'foreignstudents',
  addStudent: 'students/insert_new_student',
  graduates: 'graduates',
  studentCourseAnalysis: 'students/analysis',
  classAttendance: 'students/studentAttendance',
  admittedStudents: 'common/studentlist',
  enterGrade: 'grades/addgrade',
  editGrade: 'grades/editgradehome',
  gradeSheets: 'grades/gradesheethome',
  transcriptEdit: 'grades/transcriptedithome',
  officialTranscript: 'transcript/official',
  unofficialTranscript: 'transcript/unofficial',
  advisingConfig: 'control/config',
  advisingSchedule: 'control/advschedule',
  viewAdvisingSchedule: 'control/viewschedule',
  offeredCourses: 'common/offers',
  enrollmentList: 'common/enrollmentlist',
  addSection: 'common/addsection',
  semesters: 'semester',
  addSemester: 'semester/add',
  courses: 'course',
  departments: 'department',
  degrees: 'degree',
  rooms: 'room',
  roomBooking: 'room_booking/',
  faculties: 'faculties/',
  users: 'user/home',
  userGroups: 'user/roles',
  timeslots: 'time_slot',
  financialAid: 'financialaid',
  viewBilling: 'common/viewbilling',
  probation: 'probation/index',
  preAdvising: 'common/preadvising',
  pendingRegistration: 'common/registration',
  finalExam: 'common/finalexam',
} as const;

export type RouteKey = keyof typeof ROUTES;

function getAppRootUrl(): string {
  const withoutLogin = env.BASE_URL.replace(/\/common\/login\/?$/, '/');
  return withoutLogin.endsWith('/') ? withoutLogin : `${withoutLogin}/`;
}

/**
 * Resolves a relative route path against the SIMS application root URL.
 */
export function resolveRoute(route: string): string {
  const normalized = route.startsWith('/') ? route.slice(1) : route;
  return new URL(normalized, getAppRootUrl()).toString();
}
