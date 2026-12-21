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

  test(
    'updates fees management draft values without writing to live database',
    { tag: ['@regression', '@curriculum', '@fees-management'] },
    async ({ page, feesManagementPage }) => {
      await feesManagementPage.goto();
      const program = await feesManagementPage.editFirstFeeDraft('1200.00', '2200.00');

      await expect(page).toHaveURL(/\/settings\/fees\/?$/);
      await expect(feesManagementPage.firstFeeTitleInput).toBeVisible();
      await expect(feesManagementPage.firstFeeProgramSelect).toHaveValue(program);
      await expect(feesManagementPage.firstFeeAmountInput).toHaveValue('1200.00');
      await expect(feesManagementPage.firstFeeAmountNewInput).toHaveValue('2200.00');
      await expect(feesManagementPage.saveButton).toBeVisible();
      await expect(feesManagementPage.saveButton).toBeEnabled();
    },
  );
});
