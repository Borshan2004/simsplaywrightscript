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

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Pending Evaluation Report with selected filters',
    { tag: ['@regression', '@reports', '@pending-evaluation-report'] },
    async ({ page, pendingEvaluationReportPage }) => {
      await pendingEvaluationReportPage.goto();
      await expect(page).toHaveURL(/report\/pendingevaluation$/);
      await expect(pendingEvaluationReportPage.mainContainer).toBeVisible();
    },
  );
});
