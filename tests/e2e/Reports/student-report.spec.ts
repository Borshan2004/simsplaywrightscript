import { expect, test } from '@fixtures';

test.describe('Student Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Student Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@student-report'] },
    async ({ page, studentReportPage }) => {
      await studentReportPage.goto();

      await expect(page).toHaveURL(/report\/studentreport$/);
      await expect(studentReportPage.mainContainer).toBeVisible();
      await expect(studentReportPage.frmConfigForm).toBeVisible();
      await expect(studentReportPage.semesterCodeSelect).toBeVisible();
      await expect(studentReportPage.programSelect).toBeVisible();
      await expect(studentReportPage.typeSelect).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Student Report with selected filters',
    { tag: ['@regression', '@reports', '@student-report'] },
    async ({ page, studentReportPage }) => {
      await studentReportPage.goto();
      await expect(page).toHaveURL(/report\/studentreport$/);
      await expect(studentReportPage.mainContainer).toBeVisible();
    },
  );
});
