import { expect, test } from '@fixtures';

test.describe('Evaluation Report Summary', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Evaluation Report Summary page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@evaluation-report-summary'] },
    async ({ page, evaluationReportSummaryPage }) => {
      await evaluationReportSummaryPage.goto();

      await expect(page).toHaveURL(/common\/getFacultyEvaluationReportSummary$/);
      await expect(evaluationReportSummaryPage.mainContainer).toBeVisible();
      await expect(evaluationReportSummaryPage.fromSemesterSelect).toBeVisible();
      await expect(evaluationReportSummaryPage.toSemesterSelect).toBeVisible();
      await expect(evaluationReportSummaryPage.facultyCodeSelect).toBeAttached();
    },
  );

  // Blocked on 4 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Evaluation Report Summary with selected filters',
    { tag: ['@regression', '@reports', '@evaluation-report-summary'] },
    async ({ page, evaluationReportSummaryPage }) => {
      await evaluationReportSummaryPage.goto();
      await expect(page).toHaveURL(/common\/getFacultyEvaluationReportSummary$/);
      await expect(evaluationReportSummaryPage.mainContainer).toBeVisible();
    },
  );
});
