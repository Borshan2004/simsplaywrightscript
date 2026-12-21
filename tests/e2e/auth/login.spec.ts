import { env } from '@config/env';
import { buildTestUser } from '@data/factories/user.factory';
import { expect, test } from '@fixtures';
import { ensureAuthDir } from '@utils/storage-state.util';

test.describe('RDS Advising Authentication', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test(
    'logs in with valid credentials',
    { tag: ['@smoke', '@auth'] },
    async ({ page, loginPage, dashboardPage, authStoragePath }) => {
      await loginPage.goto();
      await loginPage.loginAndConfirmSessionTakeover(env.USER_EMAIL, env.USER_PASSWORD);

      await expect(dashboardPage.welcomeHeading).toBeVisible();
      await expect(page).toHaveURL(/registrarDashboard/);

      // SIMS allows only one active PHP session per user; refresh cached storageState so subsequent specs stay authenticated.
      ensureAuthDir(authStoragePath);
      await page.context().storageState({ path: authStoragePath });
    },
  );

  // Blocked on missing id / data-testid attribute on <div class="alert alert-danger"> login error banner in SIMS (see specs/01-login.md).
  test.fixme(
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
