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

  // Blocked on 6 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Evaluation Report By Course with selected filters',
    { tag: ['@regression', '@reports', '@evaluation-report-by-course'] },
    async ({ page, evaluationReportByCoursePage }) => {
      await evaluationReportByCoursePage.goto();
      await expect(page).toHaveURL(/common\/evaluation$/);
      await expect(evaluationReportByCoursePage.mainContainer).toBeVisible();
    },
  );
});
