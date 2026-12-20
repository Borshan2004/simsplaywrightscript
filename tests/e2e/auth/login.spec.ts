import { env } from '@config/env';
import { buildTestUser } from '@data/factories/user.factory';
import { expect, test } from '@fixtures';

test.describe('RDS Advising Authentication', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test(
    'logs in with valid credentials',
    { tag: ['@smoke', '@auth'] },
    async ({ loginPage, dashboardPage }) => {
      await loginPage.goto();
      await loginPage.loginAndConfirmSessionTakeover(env.USER_EMAIL, env.USER_PASSWORD);

      await expect(dashboardPage.welcomeHeading).toBeVisible();
    },
  );

  test(
    'shows error banner for invalid credentials',
    { tag: ['@regression', '@auth'] },
    async ({ loginPage }) => {
      const invalidUser = buildTestUser();

      await loginPage.goto();
      await loginPage.login(invalidUser.username, invalidUser.password);

      await expect(loginPage.errorBanner).toBeVisible();
    },
  );
});
