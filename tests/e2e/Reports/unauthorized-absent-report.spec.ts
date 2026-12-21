import { expect, test } from '@fixtures';

test.describe('Unauthorized Absent Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Unauthorized Absent Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@unauthorized-absent-report'] },
    async ({ page, unauthorizedAbsentReportPage }) => {
      await unauthorizedAbsentReportPage.goto();

      await expect(page).toHaveURL(/report\/unauthorizedabsent$/);
      await expect(unauthorizedAbsentReportPage.mainContainer).toBeVisible();
      await expect(unauthorizedAbsentReportPage.frmConfigForm).toBeVisible();
      await expect(unauthorizedAbsentReportPage.batchSelect).toBeVisible();
      await expect(unauthorizedAbsentReportPage.departmentSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Unauthorized Absent Report with selected filters',
    { tag: ['@regression', '@reports', '@unauthorized-absent-report'] },
    async ({ page, unauthorizedAbsentReportPage }) => {
      await unauthorizedAbsentReportPage.goto();
      await expect(page).toHaveURL(/report\/unauthorizedabsent$/);
      await expect(unauthorizedAbsentReportPage.mainContainer).toBeVisible();
    },
  );
});
