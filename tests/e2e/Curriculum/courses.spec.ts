import { expect, test } from '@fixtures';

test.describe('Courses', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Courses page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@courses'] },
    async ({ page, coursesPage }) => {
      await coursesPage.goto();

      await expect(page).toHaveURL(/\/course$/);
      await expect(coursesPage.resultsContainer).toBeVisible();
      await expect(coursesPage.courseCodeSelect).toBeVisible();
      await expect(coursesPage.openDetailedSearchButton).toBeVisible();
      await expect(coursesPage.searchButton).toBeVisible();
    },
  );
});
