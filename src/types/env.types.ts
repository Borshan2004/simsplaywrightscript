export type TestIdAttribute = 'data-testid' | 'id';

export interface RuntimeEnvironment {
  BASE_URL: string;
  TEST_ID_ATTRIBUTE: TestIdAttribute;
  USER_EMAIL: string;
  USER_PASSWORD: string;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  WORKERS: number;
  PARALLEL_EXECUTION: boolean;
  AUTH_MAX_AGE_MINUTES: number;
}
