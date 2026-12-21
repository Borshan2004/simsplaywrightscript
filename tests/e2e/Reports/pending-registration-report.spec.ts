import { expect, test } from '@fixtures';

test.describe('Pending Registration Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pending Registration Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@pending-registration-report'] },
    async ({ page, pendingRegistrationReportPage }) => {
      await pendingRegistrationReportPage.goto();

      await expect(page).toHaveURL(/report\/pendingregistration$/);
      await expect(pendingRegistrationReportPage.mainContainer).toBeVisible();
      await expect(pendingRegistrationReportPage.frmConfigForm).toBeVisible();
      await expect(pendingRegistrationReportPage.semesterSelect).toBeVisible();
    },
  );

  test(
    'generates Pending Registration Report with selected filters',
    { tag: ['@regression', '@reports', '@pending-registration-report'] },
    async ({ page, pendingRegistrationReportPage }) => {
      await pendingRegistrationReportPage.goto();
      const status = await pendingRegistrationReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getpendingregistration\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
