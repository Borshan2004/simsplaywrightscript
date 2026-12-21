import { expect, test } from '@fixtures';

test.describe('Degree Analysis Progress Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Degree Analysis Progress Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@degree-analysis-progress-report'] },
    async ({ page, degreeAnalysisProgressReportPage }) => {
      await degreeAnalysisProgressReportPage.goto();

      await expect(page).toHaveURL(/convocation\/degreeAnalysisProgress$/);
      await expect(degreeAnalysisProgressReportPage.mainContainer).toBeVisible();
      await expect(degreeAnalysisProgressReportPage.form).toBeVisible();
      await expect(degreeAnalysisProgressReportPage.yearSelect).toBeVisible();
      await expect(degreeAnalysisProgressReportPage.convocationSelect).toBeVisible();
    },
  );

  test(
    'generates Degree Analysis Progress Report with selected filters',
    { tag: ['@regression', '@reports', '@degree-analysis-progress-report'] },
    async ({ page, degreeAnalysisProgressReportPage }) => {
      await degreeAnalysisProgressReportPage.goto();
      const status = await degreeAnalysisProgressReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/convocation\/degreeAnalysisProgress\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
