import { expect, test } from '@fixtures';

test.describe('Advising Slip Print', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Slip Print page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-slip-print'] },
    async ({ page, advisingSlipPrintPage }) => {
      await advisingSlipPrintPage.goto();

      await expect(page).toHaveURL(/\/common\/semesterslip$/);
      await expect(advisingSlipPrintPage.advisingForm).toBeVisible();
      await expect(advisingSlipPrintPage.studentIdInput).toBeVisible();
      await expect(advisingSlipPrintPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on submit button (see specs/08-advising-menu.md).
  test.fixme(
    'prints Advising Slip for a student and semester',
    { tag: ['@regression', '@advising', '@advising-slip-print'] },
    async ({ page, advisingSlipPrintPage }) => {
      await advisingSlipPrintPage.goto();
      await expect(page).toHaveURL(/\/common\/semesterslip$/);
      await expect(advisingSlipPrintPage.advisingForm).toBeVisible();
    },
  );
});
