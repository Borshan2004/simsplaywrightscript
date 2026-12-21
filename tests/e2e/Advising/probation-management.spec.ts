import { expect, test } from '@fixtures';

test.describe('Probation Management', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Probation Management page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@probation-management'] },
    async ({ page, probationManagementPage }) => {
      await probationManagementPage.goto();

      await expect(page).toHaveURL(/\/probation\/index$/);
      await expect(probationManagementPage.probationForm).toBeVisible();
      await expect(probationManagementPage.allowedStudentInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on search/action controls (see specs/08-advising-menu.md).
  test.fixme(
    'views and updates student probation status',
    { tag: ['@regression', '@advising', '@probation-management'] },
    async ({ page, probationManagementPage }) => {
      await probationManagementPage.goto();
      await expect(page).toHaveURL(/\/probation\/index$/);
      await expect(probationManagementPage.probationForm).toBeVisible();
    },
  );
});
