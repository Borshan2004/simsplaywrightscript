import { expect, test } from '@fixtures';

test.describe('Advising Users Privilege', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Users Privilege page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-users-privilege'] },
    async ({ page, advisingUsersPrivilegePage }) => {
      await advisingUsersPrivilegePage.goto();

      await expect(page).toHaveURL(/\/common\/advisinguserchange$/);
      await expect(advisingUsersPrivilegePage.userForm).toBeVisible();
      await expect(advisingUsersPrivilegePage.userTypeSelect).toBeVisible();
      await expect(advisingUsersPrivilegePage.maxCourseInput).toBeVisible();
      await expect(advisingUsersPrivilegePage.maxCreditInput).toBeVisible();
      await expect(advisingUsersPrivilegePage.submitButton).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on remaining privilege checkboxes/inputs (see specs/08-advising-menu.md).
  test.fixme(
    'updates advising user privilege limits',
    { tag: ['@regression', '@advising', '@advising-users-privilege'] },
    async ({ page, advisingUsersPrivilegePage }) => {
      await advisingUsersPrivilegePage.goto();
      await expect(page).toHaveURL(/\/common\/advisinguserchange$/);
      await expect(advisingUsersPrivilegePage.userForm).toBeVisible();
    },
  );
});
