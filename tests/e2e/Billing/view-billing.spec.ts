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

  // Blocked on missing id / data-testid attributes on semesterID select and View/Edit/View Details buttons (see specs/11-billing-menu.md).
  test.fixme(
    'views billing details for a student and semester',
    { tag: ['@regression', '@billing', '@view-billing'] },
    async ({ page, viewBillingPage }) => {
      await viewBillingPage.goto();
      await expect(page).toHaveURL(/\/common\/viewbilling$/);
      await expect(viewBillingPage.billingForm).toBeVisible();
    },
  );
});
