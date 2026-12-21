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

  test(
    'navigates to New Role creation screen without modifying roles',
    { tag: ['@regression', '@others', '@user-groups'] },
    async ({ page, userGroupsPage }) => {
      await userGroupsPage.goto();
      await expect(userGroupsPage.newRoleLink).toBeVisible();
      expect(await userGroupsPage.editRoleLinks.count()).toBeGreaterThan(0);

      await userGroupsPage.openNewRole();

      await expect(page).toHaveURL(/\/user\/editrole\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
