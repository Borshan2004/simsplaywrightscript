import { expect, test } from '@fixtures';

test.describe('Program wise Advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Program wise Advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@program-wise-advising-report'] },
    async ({ page, programWiseAdvisingReportPage }) => {
      await programWiseAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/programadvising$/);
      await expect(programWiseAdvisingReportPage.mainContainer).toBeVisible();
      await expect(programWiseAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(programWiseAdvisingReportPage.semesterCodeSelect).toBeVisible();
      await expect(programWiseAdvisingReportPage.typeSelect).toBeVisible();
    },
  );

  test(
    'generates Program wise Advising Report with selected filters',
    { tag: ['@regression', '@reports', '@program-wise-advising-report'] },
    async ({ page, programWiseAdvisingReportPage }) => {
      await programWiseAdvisingReportPage.goto();
      const status = await programWiseAdvisingReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getreportdepartmentadvising\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
