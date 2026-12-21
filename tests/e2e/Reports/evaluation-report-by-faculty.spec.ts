import { expect, test } from '@fixtures';

test.describe('Evaluation Report By Faculty', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Evaluation Report By Faculty page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@evaluation-report-by-faculty'] },
    async ({ page, evaluationReportByFacultyPage }) => {
      await evaluationReportByFacultyPage.goto();

      await expect(page).toHaveURL(/common\/evaluationByFacultyCode$/);
      await expect(evaluationReportByFacultyPage.mainContainer).toBeVisible();
      await expect(evaluationReportByFacultyPage.semesterSelect).toBeVisible();
      await expect(evaluationReportByFacultyPage.facultyCodeSelect).toBeAttached();
    },
  );

  // Blocked on 3 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Evaluation Report By Faculty with selected filters',
    { tag: ['@regression', '@reports', '@evaluation-report-by-faculty'] },
    async ({ page, evaluationReportByFacultyPage }) => {
      await evaluationReportByFacultyPage.goto();
      await expect(page).toHaveURL(/common\/evaluationByFacultyCode$/);
      await expect(evaluationReportByFacultyPage.mainContainer).toBeVisible();
    },
  );
});
