import { env } from '@config/env';
import { ROUTES, resolveRoute } from '@config/routes';
import { TIMEOUTS } from '@config/timeouts';
import { expect, test as setup } from '@fixtures';
import { DashboardPage } from '@pages/DashboardPage';
import { ensureAuthDir, isStorageStateFresh } from '@utils/storage-state.util';

setup(
  'authenticate default user and cache storageState',
  async ({ browser, page, loginPage, dashboardPage, authStoragePath }) => {
    if (isStorageStateFresh(authStoragePath, env.AUTH_MAX_AGE_MINUTES)) {
      const probeContext = await browser.newContext({ storageState: authStoragePath });
      const probePage = await probeContext.newPage();
      const probeDashboard = new DashboardPage(probePage);

      try {
        await probePage.goto(resolveRoute(ROUTES.dashboard), { waitUntil: 'domcontentloaded' });
        const sessionActive = await probeDashboard.welcomeHeading
          .waitFor({ state: 'visible', timeout: TIMEOUTS.short })
          .then(() => true)
          .catch(() => false);
        if (sessionActive) {
          return;
        }
      } finally {
        await probeContext.close();
      }
    }

    await loginPage.goto();
    await loginPage.loginAndConfirmSessionTakeover(env.USER_EMAIL, env.USER_PASSWORD);

    await expect(dashboardPage.navMenu).toBeVisible();
    await expect(page).toHaveURL(/registrarDashboard/);

    ensureAuthDir(authStoragePath);
    await page.context().storageState({ path: authStoragePath });
  },
);
