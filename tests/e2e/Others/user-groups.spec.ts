import { expect, test } from '@fixtures';

test.describe('User Groups', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads User Groups page with cached authenticated session',
    { tag: ['@smoke', '@others', '@user-groups'] },
    async ({ page, userGroupsPage }) => {
      await userGroupsPage.goto();

      await expect(page).toHaveURL(/\/user\/roles$/);
      await expect(userGroupsPage.navMenu).toBeVisible();
    },
  );

  // Blocked on missing content-level id / data-testid attributes on User Groups page (see specs/12-others-menu.md).
  test.fixme(
    'manages user group roles and permissions',
    { tag: ['@regression', '@others', '@user-groups'] },
    async ({ page, userGroupsPage }) => {
      await userGroupsPage.goto();
      await expect(page).toHaveURL(/\/user\/roles$/);
      await expect(userGroupsPage.navMenu).toBeVisible();
    },
  );
});
