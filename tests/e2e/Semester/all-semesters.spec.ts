import { expect, test } from '@fixtures';

test.describe('All Semesters', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads All Semesters page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@all-semesters'] },
    async ({ page, allSemestersPage }) => {
      await allSemestersPage.goto();

      await expect(page).toHaveURL(/\/semester$/);
      await expect(allSemestersPage.resultsContainer).toBeVisible();
      await expect(allSemestersPage.semesterCodeInput).toBeVisible();
      await expect(allSemestersPage.openDetailedSearchButton).toBeVisible();
      await expect(allSemestersPage.searchButton).toBeVisible();
    },
  );
});
