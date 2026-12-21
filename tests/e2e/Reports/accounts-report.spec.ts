import { expect, test } from '@fixtures';

test.describe('Accounts Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Accounts Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@accounts-report'] },
    async ({ page, accountsReportPage }) => {
      await accountsReportPage.goto();

      await expect(page).toHaveURL(/report\/accounts$/);
      await expect(accountsReportPage.mainContainer).toBeVisible();
      await expect(accountsReportPage.frmConfigForm).toBeVisible();
      await expect(accountsReportPage.semesterSelect).toBeVisible();
    },
  );

  test(
    'generates Accounts Report with selected filters',
    { tag: ['@regression', '@reports', '@accounts-report'] },
    async ({ page, accountsReportPage }) => {
      await accountsReportPage.goto();
      const status = await accountsReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getaccounts\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
