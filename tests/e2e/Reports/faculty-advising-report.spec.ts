import { expect, test } from '@fixtures';

test.describe('Faculty Advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Faculty Advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@faculty-advising-report'] },
    async ({ page, facultyAdvisingReportPage }) => {
      await facultyAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/facultyadvising$/);
      await expect(facultyAdvisingReportPage.mainContainer).toBeVisible();
      await expect(facultyAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(facultyAdvisingReportPage.semesterSelect).toBeVisible();
      await expect(facultyAdvisingReportPage.facultyInput).toBeVisible();
    },
  );

  test(
    'generates Faculty Advising Report with selected filters',
    { tag: ['@regression', '@reports', '@faculty-advising-report'] },
    async ({ page, facultyAdvisingReportPage }) => {
      await facultyAdvisingReportPage.goto();
      await facultyAdvisingReportPage.generateReport();
      await expect(page).toHaveURL(/report\/getfacultyadvising/i);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
