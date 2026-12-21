import { expect, test } from '@fixtures';

test.describe('Current Offered Courses', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Current Offered Courses page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@current-offered-courses'] },
    async ({ page, currentOfferedCoursesPage }) => {
      await currentOfferedCoursesPage.goto();

      await expect(page).toHaveURL(/\/common\/offers$/);
      await expect(currentOfferedCoursesPage.offersTable).toBeVisible();
      await expect(currentOfferedCoursesPage.semesterCodeSelect).toBeVisible();
      await expect(currentOfferedCoursesPage.actionButton).toBeVisible();
    },
  );
});
