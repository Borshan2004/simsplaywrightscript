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

  test(
    'generates Evaluation Report Summary with selected filters',
    { tag: ['@regression', '@reports', '@evaluation-report-summary'] },
    async ({ page, evaluationReportSummaryPage }) => {
      await evaluationReportSummaryPage.goto();
      const status = await evaluationReportSummaryPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/common\/getFacultyEvaluationReportSummary\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
