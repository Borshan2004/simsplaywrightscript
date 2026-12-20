export const AUTH_STORAGE_PATHS = {
  user: 'playwright/.auth/user.json',
  admin: 'playwright/.auth/admin.json',
} as const;

export const TEST_TAGS = {
  smoke: '@smoke',
  regression: '@regression',
  critical: '@critical',
  auth: '@auth',
  api: '@api',
} as const;
