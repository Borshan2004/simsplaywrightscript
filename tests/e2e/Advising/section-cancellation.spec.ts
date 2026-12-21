import { expect, test } from '@fixtures';

test.describe('Section Cancellation', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Section Cancellation page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@section-cancellation'] },
    async ({ page, sectionCancellationPage }) => {
      await sectionCancellationPage.goto();

      await expect(page).toHaveURL(/\/common\/cancelsection$/);
      await expect(sectionCancellationPage.mainContainer).toBeVisible();
    },
  );

  test(
    'searches sections for cancellation without mutating records',
    { tag: ['@regression', '@advising', '@section-cancellation'] },
    async ({ page, sectionCancellationPage }) => {
      await sectionCancellationPage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/searchcancelsection') && res.request().method() === 'POST',
        ),
        sectionCancellationPage.searchSections('CSE115', '1'),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
