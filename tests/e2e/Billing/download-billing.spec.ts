import { expect, test } from '@fixtures';

test.describe('Download Billing', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Download Billing page with cached authenticated session',
    { tag: ['@smoke', '@billing', '@download-billing'] },
    async ({ page, downloadBillingPage }) => {
      await downloadBillingPage.goto();

      await expect(page).toHaveURL(/\/common\/downloadbilling$/);
      await expect(downloadBillingPage.downloadForm).toBeVisible();
      await expect(downloadBillingPage.startDateInput).toBeVisible();
      await expect(downloadBillingPage.endDateInput).toBeVisible();
      await expect(downloadBillingPage.gradeCheckbox).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on semester select and Download Excel submit button (see specs/11-billing-menu.md).
  test.fixme(
    'downloads student billing Excel report for a date range and semester',
    { tag: ['@regression', '@billing', '@download-billing'] },
    async ({ page, downloadBillingPage }) => {
      await downloadBillingPage.goto();
      await expect(page).toHaveURL(/\/common\/downloadbilling$/);
      await expect(downloadBillingPage.downloadForm).toBeVisible();
    },
  );
});
