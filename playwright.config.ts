import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';
import { TIMEOUTS } from './config/timeouts';

export default defineConfig({
  testDir: './tests',
  timeout: TIMEOUTS.test,
  fullyParallel: env.PARALLEL_EXECUTION,
  workers: env.WORKERS,
  retries: process.env.CI ? 2 : 0,
  expect: {
    timeout: TIMEOUTS.assertion,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: env.BASE_URL,
    testIdAttribute: env.TEST_ID_ATTRIBUTE,
    actionTimeout: TIMEOUTS.action,
    navigationTimeout: TIMEOUTS.navigation,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /setup[\\/].*\.setup\.ts/,
    },
    {
      name: 'e2e',
      testMatch: /e2e[\\/].*\.spec\.ts/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
    },
    {
      name: 'api',
      testMatch: /api[\\/].*\.api\.spec\.ts/,
    },
  ],
});
