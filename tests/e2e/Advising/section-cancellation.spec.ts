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

  // Blocked on missing id / data-testid attributes on search/cancel controls (see specs/08-advising-menu.md).
  test.fixme(
    'searches and cancels a section',
    { tag: ['@regression', '@advising', '@section-cancellation'] },
    async ({ page, sectionCancellationPage }) => {
      await sectionCancellationPage.goto();
      await expect(page).toHaveURL(/\/common\/cancelsection$/);
      await expect(sectionCancellationPage.mainContainer).toBeVisible();
    },
  );
});
