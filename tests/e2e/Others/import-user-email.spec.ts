import { expect, test } from '@fixtures';

test.describe('Import User Email', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import User Email page with cached authenticated session',
    { tag: ['@smoke', '@others', '@import-user-email'] },
    async ({ page, importUserEmailPage }) => {
      await importUserEmailPage.goto();

      await expect(page).toHaveURL(/\/control\/importmail$/);
      await expect(importUserEmailPage.importForm).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on csvfile and submit controls (see specs/12-others-menu.md).
  test.fixme(
    'uploads user email CSV file',
    { tag: ['@regression', '@others', '@import-user-email'] },
    async ({ page, importUserEmailPage }) => {
      await importUserEmailPage.goto();
      await expect(page).toHaveURL(/\/control\/importmail$/);
      await expect(importUserEmailPage.importForm).toBeVisible();
    },
  );
});
