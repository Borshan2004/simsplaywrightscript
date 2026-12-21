import { expect, test } from '@fixtures';

test.describe('Fees Management', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Fees Management page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@fees-management'] },
    async ({ page, feesManagementPage }) => {
      await feesManagementPage.goto();

      await expect(page).toHaveURL(/\/settings\/fees\/?$/);
      await expect(feesManagementPage.mainContainer).toBeVisible();
      await expect(feesManagementPage.feesTable).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on fee inputs and save button (see specs/10-curriculum-menu.md).
  test.fixme(
    'updates fees management configuration',
    { tag: ['@regression', '@curriculum', '@fees-management'] },
    async ({ page, feesManagementPage }) => {
      await feesManagementPage.goto();
      await expect(page).toHaveURL(/\/settings\/fees\/?$/);
      await expect(feesManagementPage.feesTable).toBeVisible();
    },
  );
});
