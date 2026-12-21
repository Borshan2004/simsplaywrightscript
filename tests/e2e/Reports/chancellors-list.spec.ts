import { expect, test } from '@fixtures';

test.describe('Chancellor\'s List', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Chancellor\'s List page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@chancellors-list'] },
    async ({ page, chancellorsListReportPage }) => {
      await chancellorsListReportPage.goto();

      await expect(page).toHaveURL(/report\/chancellorlist$/);
      await expect(chancellorsListReportPage.mainContainer).toBeVisible();
      await expect(chancellorsListReportPage.frmConfigForm).toBeVisible();
      await expect(chancellorsListReportPage.semesterSelect).toBeVisible();
      await expect(chancellorsListReportPage.programSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Chancellor\'s List with selected filters',
    { tag: ['@regression', '@reports', '@chancellors-list'] },
    async ({ page, chancellorsListReportPage }) => {
      await chancellorsListReportPage.goto();
      await expect(page).toHaveURL(/report\/chancellorlist$/);
      await expect(chancellorsListReportPage.mainContainer).toBeVisible();
    },
  );
});
