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

  test(
    'loads financial aid posting records for a selected semester without posting changes',
    { tag: ['@regression', '@billing', '@financial-aid-posting'] },
    async ({ page, financialAidPostingPage }) => {
      await financialAidPostingPage.goto();

      const [postListResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/financialaid/troyeePosting') && res.request().method() === 'POST',
        ),
        financialAidPostingPage.loadSemesterPostingList(),
      ]);

      expect(postListResponse.status()).toBeLessThan(400);
      await expect(page).toHaveURL(/\/financialaid\/troyeePosting$/);
      await expect(financialAidPostingPage.mainContainer).toBeVisible();
      await expect(financialAidPostingPage.proceedButton).toBeVisible();
    },
  );
});
