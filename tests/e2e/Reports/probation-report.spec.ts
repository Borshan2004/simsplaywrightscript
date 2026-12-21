import { expect, test } from '@fixtures';

test.describe('Probation Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Probation Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@probation-report'] },
    async ({ page, probationReportPage }) => {
      await probationReportPage.goto();

      await expect(page).toHaveURL(/report\/probation$/);
      await expect(probationReportPage.mainContainer).toBeVisible();
      await expect(probationReportPage.frmConfigForm).toBeVisible();
      await expect(probationReportPage.semesterCodeToSelect).toBeVisible();
      await expect(probationReportPage.semesterCodeFromSelect).toBeVisible();
      await expect(probationReportPage.programSelect).toBeVisible();
      await expect(probationReportPage.typeSelect).toBeVisible();
      await expect(probationReportPage.probationSelect).toBeVisible();
    },
  );

  test(
    'generates Probation Report with selected filters',
    { tag: ['@regression', '@reports', '@probation-report'] },
    async ({ page, probationReportPage }) => {
      await probationReportPage.goto();
      const status = await probationReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getprobationreport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
