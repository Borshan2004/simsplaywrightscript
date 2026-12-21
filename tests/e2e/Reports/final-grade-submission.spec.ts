import { expect, test } from '@fixtures';

test.describe('Final Grade Submission', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Final Grade Submission page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@final-grade-submission'] },
    async ({ page, finalGradeSubmissionReportPage }) => {
      await finalGradeSubmissionReportPage.goto();

      await expect(page).toHaveURL(/report\/finalgrade$/);
      await expect(finalGradeSubmissionReportPage.mainContainer).toBeVisible();
      await expect(finalGradeSubmissionReportPage.semesterCodeSelect).toBeVisible();
      await expect(finalGradeSubmissionReportPage.departmentSelect).toBeVisible();
      await expect(finalGradeSubmissionReportPage.typeSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Final Grade Submission with selected filters',
    { tag: ['@regression', '@reports', '@final-grade-submission'] },
    async ({ page, finalGradeSubmissionReportPage }) => {
      await finalGradeSubmissionReportPage.goto();
      await expect(page).toHaveURL(/report\/finalgrade$/);
      await expect(finalGradeSubmissionReportPage.mainContainer).toBeVisible();
    },
  );
});
