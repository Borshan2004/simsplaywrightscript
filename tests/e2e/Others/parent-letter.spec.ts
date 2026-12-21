import { expect, test } from '@fixtures';

test.describe('Parent Letter', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Parent Letter page with cached authenticated session',
    { tag: ['@smoke', '@others', '@parent-letter'] },
    async ({ page, parentLetterPage }) => {
      await parentLetterPage.goto();

      await expect(page).toHaveURL(/\/common\/parentletter$/);
      await expect(parentLetterPage.startIdInput).toBeVisible();
      await expect(parentLetterPage.endIdInput).toBeVisible();
      await expect(parentLetterPage.letterTextarea).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on batch, status, signature, and submit controls (see specs/12-others-menu.md).
  test.fixme(
    'generates parent letter for student range',
    { tag: ['@regression', '@others', '@parent-letter'] },
    async ({ page, parentLetterPage }) => {
      await parentLetterPage.goto();
      await expect(page).toHaveURL(/\/common\/parentletter$/);
      await expect(parentLetterPage.startIdInput).toBeVisible();
    },
  );
});
