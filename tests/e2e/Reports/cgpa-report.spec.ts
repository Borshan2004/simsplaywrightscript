import { expect, test } from '@fixtures';

test.describe('CGPA report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads CGPA report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@cgpa-report'] },
    async ({ page, cgpaReportPage }) => {
      await cgpaReportPage.goto();

      await expect(page).toHaveURL(/report\/cgpareport$/);
      await expect(cgpaReportPage.mainContainer).toBeVisible();
      await expect(cgpaReportPage.frmConfigForm).toBeVisible();
      await expect(cgpaReportPage.batchSelect).toBeVisible();
      await expect(cgpaReportPage.semesterSelect).toBeVisible();
      await expect(cgpaReportPage.programSelect).toBeVisible();
      await expect(cgpaReportPage.startCGPAInput).toBeVisible();
      await expect(cgpaReportPage.endCGPAInput).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates CGPA report with selected filters',
    { tag: ['@regression', '@reports', '@cgpa-report'] },
    async ({ page, cgpaReportPage }) => {
      await cgpaReportPage.goto();
      await expect(page).toHaveURL(/report\/cgpareport$/);
      await expect(cgpaReportPage.mainContainer).toBeVisible();
    },
  );
});
