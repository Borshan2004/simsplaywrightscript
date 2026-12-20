import { test as base } from '@playwright/test';
import { AUTH_STORAGE_PATHS } from '@data/static/ui-constants';

export interface AuthFixtures {
  authStoragePath: string;
}

export const authTest = base.extend<AuthFixtures>({
  authStoragePath: async ({}, use) => {
    await use(AUTH_STORAGE_PATHS.user);
  },
});
