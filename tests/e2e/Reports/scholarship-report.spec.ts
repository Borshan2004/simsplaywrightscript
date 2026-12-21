import { expect, test } from '@fixtures';

test.describe('Scholarship Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Scholarship Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@scholarship-report'] },
    async ({ page, scholarshipReportPage }) => {
      await scholarshipReportPage.goto();

      await expect(page).toHaveURL(/report\/scholarship$/);
      await expect(scholarshipReportPage.mainContainer).toBeVisible();
      await expect(scholarshipReportPage.frmConfigForm).toBeVisible();
      await expect(scholarshipReportPage.batchSelect).toBeVisible();
      await expect(scholarshipReportPage.examSelect).toBeVisible();
      await expect(scholarshipReportPage.divisionSelect).toBeVisible();
    },
  );

  test(
    'generates Scholarship Report with selected filters',
    { tag: ['@regression', '@reports', '@scholarship-report'] },
    async ({ page, scholarshipReportPage }) => {
      await scholarshipReportPage.goto();
      const status = await scholarshipReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getscholarshipreport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
