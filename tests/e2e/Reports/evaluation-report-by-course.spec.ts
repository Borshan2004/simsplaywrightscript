import { expect, test } from '@fixtures';

test.describe('Evaluation Report By Course', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Evaluation Report By Course page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@evaluation-report-by-course'] },
    async ({ page, evaluationReportByCoursePage }) => {
      await evaluationReportByCoursePage.goto();

      await expect(page).toHaveURL(/common\/evaluation$/);
      await expect(evaluationReportByCoursePage.mainContainer).toBeVisible();
      await expect(evaluationReportByCoursePage.semesterSelect).toBeVisible();
      await expect(evaluationReportByCoursePage.departmentSelect).toBeAttached();
      await expect(evaluationReportByCoursePage.courseCodeSelect).toBeAttached();
    },
  );

  test(
    'generates Evaluation Report By Course with selected filters',
    { tag: ['@regression', '@reports', '@evaluation-report-by-course'] },
    async ({ page, evaluationReportByCoursePage }) => {
      await evaluationReportByCoursePage.goto();
      const status = await evaluationReportByCoursePage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/common\/evaluation\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
