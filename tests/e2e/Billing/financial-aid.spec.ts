import { expect, test } from '@fixtures';

test.describe('Financial Aid', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Financial Aid page with cached authenticated session',
    { tag: ['@smoke', '@billing', '@financial-aid'] },
    async ({ page, financialAidPage }) => {
      await financialAidPage.goto();

      await expect(page).toHaveURL(/\/financialaid$/);
      await expect(financialAidPage.resultsContainer).toBeVisible();
      await expect(financialAidPage.studentNumberInput).toBeVisible();
      await expect(financialAidPage.openDetailedSearchButton).toBeVisible();
      await expect(financialAidPage.searchButton).toBeVisible();
    },
  );
});
