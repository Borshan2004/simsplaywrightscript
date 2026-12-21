import { expect, test } from '@fixtures';

test.describe('Pre-advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pre-advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@pre-advising-report'] },
    async ({ page, preAdvisingReportPage }) => {
      await preAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/preadvising$/);
      await expect(preAdvisingReportPage.mainContainer).toBeVisible();
      await expect(preAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(preAdvisingReportPage.semesterSelect).toBeVisible();
      await expect(preAdvisingReportPage.departmentSelect).toBeVisible();
    },
  );

  test(
    'generates Pre-advising Report with selected filters',
    { tag: ['@regression', '@reports', '@pre-advising-report'] },
    async ({ page, preAdvisingReportPage }) => {
      await preAdvisingReportPage.goto();
      await preAdvisingReportPage.generateReport();
      await expect(page).toHaveURL(/report\/getpreadvisingreport/i);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
