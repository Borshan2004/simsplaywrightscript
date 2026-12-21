import { expect, test } from '@fixtures';

test.describe('Prerequisite Courses', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Prerequisite Courses page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@prerequisite-courses'] },
    async ({ page, prerequisiteCoursesPage }) => {
      await prerequisiteCoursesPage.goto();

      await expect(page).toHaveURL(/\/common\/allprereq\/?$/);
      await expect(prerequisiteCoursesPage.mainContainer).toBeVisible();
      await expect(prerequisiteCoursesPage.departmentSelect).toBeVisible();
    },
  );
});
