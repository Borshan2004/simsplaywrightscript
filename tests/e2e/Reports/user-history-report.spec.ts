import { expect, test } from '@fixtures';

test.describe('User History Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads User History Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@user-history-report'] },
    async ({ page, userHistoryReportPage }) => {
      await userHistoryReportPage.goto();

      await expect(page).toHaveURL(/report\/userhistory$/);
      await expect(userHistoryReportPage.mainContainer).toBeVisible();
      await expect(userHistoryReportPage.frmConfigForm).toBeVisible();
    },
  );

  test(
    'generates User History Report with selected filters',
    { tag: ['@regression', '@reports', '@user-history-report'] },
    async ({ page, userHistoryReportPage }) => {
      await userHistoryReportPage.goto();
      const status = await userHistoryReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getuserhistory\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
