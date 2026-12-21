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

  test(
    'generates CGPA report with selected filters',
    { tag: ['@regression', '@reports', '@cgpa-report'] },
    async ({ page, cgpaReportPage }) => {
      await cgpaReportPage.goto();
      const status = await cgpaReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getcgpareport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
