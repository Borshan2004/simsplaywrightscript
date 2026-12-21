import { expect, test } from '@fixtures';

test.describe('Pre-advising Slip Print', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pre-advising Slip Print page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@pre-advising-slip-print'] },
    async ({ page, preAdvisingSlipPrintPage }) => {
      await preAdvisingSlipPrintPage.goto();

      await expect(page).toHaveURL(/\/common\/preAdvisinglip$/);
      await expect(preAdvisingSlipPrintPage.advisingForm).toBeVisible();
      await expect(preAdvisingSlipPrintPage.studentIdInput).toBeVisible();
      await expect(preAdvisingSlipPrintPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on submit button (see specs/08-advising-menu.md).
  test.fixme(
    'prints Pre-advising Slip for a student and semester',
    { tag: ['@regression', '@advising', '@pre-advising-slip-print'] },
    async ({ page, preAdvisingSlipPrintPage }) => {
      await preAdvisingSlipPrintPage.goto();
      await expect(page).toHaveURL(/\/common\/preAdvisinglip$/);
      await expect(preAdvisingSlipPrintPage.advisingForm).toBeVisible();
    },
  );
});
