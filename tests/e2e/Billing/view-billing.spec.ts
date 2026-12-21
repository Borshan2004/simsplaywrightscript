import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('View Billing', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads View Billing page with cached authenticated session',
    { tag: ['@smoke', '@billing', '@view-billing'] },
    async ({ page, viewBillingPage }) => {
      await viewBillingPage.goto();

      await expect(page).toHaveURL(/\/common\/viewbilling$/);
      await expect(viewBillingPage.billingForm).toBeVisible();
      await expect(viewBillingPage.studentIdInput).toBeVisible();
    },
  );

  test(
    'views billing details for a student and semester',
    { tag: ['@regression', '@billing', '@view-billing'] },
    async ({ page, viewBillingPage }) => {
      const sampleStudentId = String(faker.number.int({ min: 1000000, max: 9999999 }));

      await viewBillingPage.goto();

      const [viewResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/viewsinglebill') && res.request().method() === 'POST',
          { timeout: 60_000 },
        ),
        viewBillingPage.viewStudentBilling(sampleStudentId),
      ]);

      expect(viewResponse.status()).toBeLessThan(400);
      await expect(page).toHaveURL(/\/common\/viewsinglebill$/);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
