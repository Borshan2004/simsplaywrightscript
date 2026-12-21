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

  // Blocked on missing id / data-testid attributes on grid checkboxes, pagination, and operator selects (see specs/12-others-menu.md).
  test.fixme(
    'searches users by username',
    { tag: ['@regression', '@others', '@users'] },
    async ({ page, usersPage }) => {
      await usersPage.goto();
      await expect(page).toHaveURL(/\/user\/home$/);
      await expect(usersPage.resultsContainer).toBeVisible();
    },
  );
});
