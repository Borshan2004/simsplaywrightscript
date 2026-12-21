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

  test(
    'downloads student billing Excel report for a date range and semester',
    { tag: ['@regression', '@billing', '@download-billing'] },
    async ({ page, downloadBillingPage }) => {
      await downloadBillingPage.goto();

      const [billingResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/semesterbilling') && res.request().method() === 'POST',
        ),
        downloadBillingPage.submitBillingDownload('12/01/2026', '12/21/2026'),
      ]);

      expect(billingResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
