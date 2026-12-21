import { expect, test } from '@fixtures';

test.describe('Pending Evaluation Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pending Evaluation Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@pending-evaluation-report'] },
    async ({ page, pendingEvaluationReportPage }) => {
      await pendingEvaluationReportPage.goto();

      await expect(page).toHaveURL(/report\/pendingevaluation$/);
      await expect(pendingEvaluationReportPage.mainContainer).toBeVisible();
      await expect(pendingEvaluationReportPage.frmConfigForm).toBeVisible();
      await expect(pendingEvaluationReportPage.semesterSelect).toBeVisible();
      await expect(pendingEvaluationReportPage.departmentSelect).toBeVisible();
    },
  );

  test(
    'generates Pending Evaluation Report with selected filters',
    { tag: ['@regression', '@reports', '@pending-evaluation-report'] },
    async ({ page, pendingEvaluationReportPage }) => {
      await pendingEvaluationReportPage.goto();
      const status = await pendingEvaluationReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getpendingevaluation\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
