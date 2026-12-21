import { expect, test } from '@fixtures';

test.describe('Foreign Student Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Foreign Student Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@foreign-student-report'] },
    async ({ page, foreignStudentReportPage }) => {
      await foreignStudentReportPage.goto();

      await expect(page).toHaveURL(/report\/foreignstudentreport$/);
      await expect(foreignStudentReportPage.mainContainer).toBeVisible();
      await expect(foreignStudentReportPage.frmConfigForm).toBeVisible();
      await expect(foreignStudentReportPage.visaStatusSelect).toBeVisible();
      await expect(foreignStudentReportPage.fromDateInput).toBeVisible();
      await expect(foreignStudentReportPage.toDateInput).toBeVisible();
      await expect(foreignStudentReportPage.foreignstudentreporttable).toBeAttached();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Foreign Student Report with selected filters',
    { tag: ['@regression', '@reports', '@foreign-student-report'] },
    async ({ page, foreignStudentReportPage }) => {
      await foreignStudentReportPage.goto();
      await expect(page).toHaveURL(/report\/foreignstudentreport$/);
      await expect(foreignStudentReportPage.mainContainer).toBeVisible();
    },
  );
});
