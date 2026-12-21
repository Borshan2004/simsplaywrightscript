import { expect, test } from '@fixtures';

test.describe('Grade Change report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Grade Change report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@grade-change-report'] },
    async ({ page, gradeChangeReportPage }) => {
      await gradeChangeReportPage.goto();

      await expect(page).toHaveURL(/report\/gradechange$/);
      await expect(gradeChangeReportPage.mainContainer).toBeVisible();
      await expect(gradeChangeReportPage.frmConfigForm).toBeVisible();
      await expect(gradeChangeReportPage.programSelect).toBeVisible();
      await expect(gradeChangeReportPage.semesterSelect).toBeVisible();
      await expect(gradeChangeReportPage.startdateInput).toBeVisible();
      await expect(gradeChangeReportPage.enddateInput).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Grade Change report with selected filters',
    { tag: ['@regression', '@reports', '@grade-change-report'] },
    async ({ page, gradeChangeReportPage }) => {
      await gradeChangeReportPage.goto();
      await expect(page).toHaveURL(/report\/gradechange$/);
      await expect(gradeChangeReportPage.mainContainer).toBeVisible();
    },
  );
});
