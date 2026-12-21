import { expect, test } from '@fixtures';

test.describe('Room Utilization Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Room Utilization Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@room-utilization-report'] },
    async ({ page, roomUtilizationReportPage }) => {
      await roomUtilizationReportPage.goto();

      await expect(page).toHaveURL(/report\/roomutilization$/);
      await expect(roomUtilizationReportPage.mainContainer).toBeVisible();
      await expect(roomUtilizationReportPage.frmConfigForm).toBeVisible();
      await expect(roomUtilizationReportPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Room Utilization Report with selected filters',
    { tag: ['@regression', '@reports', '@room-utilization-report'] },
    async ({ page, roomUtilizationReportPage }) => {
      await roomUtilizationReportPage.goto();
      await expect(page).toHaveURL(/report\/roomutilization$/);
      await expect(roomUtilizationReportPage.mainContainer).toBeVisible();
    },
  );
});
