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

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates User History Report with selected filters',
    { tag: ['@regression', '@reports', '@user-history-report'] },
    async ({ page, userHistoryReportPage }) => {
      await userHistoryReportPage.goto();
      await expect(page).toHaveURL(/report\/userhistory$/);
      await expect(userHistoryReportPage.mainContainer).toBeVisible();
    },
  );
});
