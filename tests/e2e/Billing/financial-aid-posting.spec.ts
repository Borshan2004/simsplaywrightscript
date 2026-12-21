import { expect, test } from '@fixtures';

test.describe('Financial Aid Posting', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Financial Aid Posting page with cached authenticated session',
    { tag: ['@smoke', '@billing', '@financial-aid-posting'] },
    async ({ page, financialAidPostingPage }) => {
      await financialAidPostingPage.goto();

      await expect(page).toHaveURL(/\/financialaid\/troyeePosting$/);
      await expect(financialAidPostingPage.mainContainer).toBeVisible();
      await expect(financialAidPostingPage.semesterSelect).toBeVisible();
      await expect(financialAidPostingPage.tableWrapper).toBeVisible();
      await expect(financialAidPostingPage.checkAllCheckbox).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on submit, Proceed, and modal confirmation buttons (see specs/11-billing-menu.md).
  test.fixme(
    'submits and posts financial aid records for a semester',
    { tag: ['@regression', '@billing', '@financial-aid-posting'] },
    async ({ page, financialAidPostingPage }) => {
      await financialAidPostingPage.goto();
      await expect(page).toHaveURL(/\/financialaid\/troyeePosting$/);
      await expect(financialAidPostingPage.mainContainer).toBeVisible();
    },
  );
});
