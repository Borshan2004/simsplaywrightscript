import { expect, test } from '@fixtures';

test.describe('Degrees', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Degrees page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@degrees'] },
    async ({ page, degreesPage }) => {
      await degreesPage.goto();

      await expect(page).toHaveURL(/\/degree$/);
      await expect(degreesPage.resultsContainer).toBeVisible();
      await expect(degreesPage.degreeCodeInput).toBeVisible();
      await expect(degreesPage.openDetailedSearchButton).toBeVisible();
      await expect(degreesPage.searchButton).toBeVisible();
    },
  );
});
