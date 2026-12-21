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

  test(
    'prepares user email CSV upload without writing to live database',
    { tag: ['@regression', '@others', '@import-user-email'] },
    async ({ page, importUserEmailPage }) => {
      await importUserEmailPage.goto();
      await importUserEmailPage.attachCsv('user-emails.csv');

      await expect(page).toHaveURL(/\/control\/importmail$/);
      await expect(importUserEmailPage.csvFileInput).toHaveValue(/user-emails\.csv$/);
      await expect(importUserEmailPage.updateButton).toBeVisible();
      await expect(importUserEmailPage.updateButton).toBeEnabled();
    },
  );
});
