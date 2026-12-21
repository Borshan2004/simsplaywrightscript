import { expect, test } from '@fixtures';

test.describe('Dean\'s List', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Dean\'s List page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@deans-list'] },
    async ({ page, deansListReportPage }) => {
      await deansListReportPage.goto();

      await expect(page).toHaveURL(/report\/deanlist$/);
      await expect(deansListReportPage.mainContainer).toBeVisible();
      await expect(deansListReportPage.frmConfigForm).toBeVisible();
      await expect(deansListReportPage.semesterSelect).toBeVisible();
      await expect(deansListReportPage.programSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Dean\'s List with selected filters',
    { tag: ['@regression', '@reports', '@deans-list'] },
    async ({ page, deansListReportPage }) => {
      await deansListReportPage.goto();
      await expect(page).toHaveURL(/report\/deanlist$/);
      await expect(deansListReportPage.mainContainer).toBeVisible();
    },
  );
});
