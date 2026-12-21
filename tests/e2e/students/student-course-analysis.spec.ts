import { expect, test } from '@fixtures';

test.describe('Student Course Analysis', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Student Course Analysis page with cached authenticated session',
    { tag: ['@smoke', '@students', '@student-course-analysis'] },
    async ({ page, studentCourseAnalysisPage }) => {
      await studentCourseAnalysisPage.goto();

      await expect(page).toHaveURL(/\/students\/analysis$/);
      await expect(studentCourseAnalysisPage.mainContainer).toBeVisible();
    },
  );
});
