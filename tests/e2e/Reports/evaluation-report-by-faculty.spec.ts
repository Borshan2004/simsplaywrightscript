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

  test(
    'generates Evaluation Report By Faculty with selected filters',
    { tag: ['@regression', '@reports', '@evaluation-report-by-faculty'] },
    async ({ page, evaluationReportByFacultyPage }) => {
      await evaluationReportByFacultyPage.goto();
      const status = await evaluationReportByFacultyPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/common\/evaluationByFacultyCode\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
