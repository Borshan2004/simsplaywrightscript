import { expect, test } from '@fixtures';

test.describe('Users', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Users page with cached authenticated session',
    { tag: ['@smoke', '@others', '@users'] },
    async ({ page, usersPage }) => {
      await usersPage.goto();

      await expect(page).toHaveURL(/\/user\/home$/);
      await expect(usersPage.resultsContainer).toBeVisible();
      await expect(usersPage.userNameInput).toBeVisible();
    },
  );

  test(
    'searches users by username',
    { tag: ['@regression', '@others', '@users'] },
    async ({ usersPage }) => {
      await usersPage.goto();
      await usersPage.searchByUsername('test7', 'userName', 'DESC');

      await expect(usersPage.closeDetailedSearchButton).toBeVisible();
      await expect(usersPage.userNameInput).toHaveValue('test7');
      await expect(usersPage.sortOrderSelect).toHaveValue('DESC');
      await expect(usersPage.resultsContainer).toBeVisible();
    },
  );
});
