export type UserRole = 'user' | 'student' | 'admin';

export interface UserCredentials {
  username: string;
  password: string;
}

export interface TestUser extends UserCredentials {
  email: string;
  fullName: string;
  studentId: string;
  role: UserRole;
}

export interface ApiResponse<T> {
  status: number;
  ok: boolean;
  url: string;
  data: T;
}
