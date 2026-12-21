import { expect, test } from '@fixtures';

test.describe('Detail Advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Detail Advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@detail-advising-report'] },
    async ({ page, detailAdvisingReportPage }) => {
      await detailAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/advisingreport$/);
      await expect(detailAdvisingReportPage.mainContainer).toBeVisible();
      await expect(detailAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(detailAdvisingReportPage.batchSelect).toBeVisible();
      await expect(detailAdvisingReportPage.departmentSelect).toBeVisible();
      await expect(detailAdvisingReportPage.semesterSelect).toBeVisible();
      await expect(detailAdvisingReportPage.startdateInput).toBeVisible();
      await expect(detailAdvisingReportPage.enddateInput).toBeVisible();
    },
  );

  test(
    'generates Detail Advising Report with selected filters',
    { tag: ['@regression', '@reports', '@detail-advising-report'] },
    async ({ page, detailAdvisingReportPage }) => {
      await detailAdvisingReportPage.goto();
      const status = await detailAdvisingReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getadvisingreport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
