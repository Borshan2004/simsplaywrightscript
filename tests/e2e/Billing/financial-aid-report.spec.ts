import { expect, test } from '@fixtures';

test.describe('Financial Aid Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Financial Aid Report page with cached authenticated session',
    { tag: ['@smoke', '@billing', '@financial-aid-report'] },
    async ({ page, financialAidReportPage }) => {
      await financialAidReportPage.goto();

      await expect(page).toHaveURL(/\/financialaid\/report$/);
      await expect(financialAidReportPage.mainContainer).toBeVisible();
      await expect(financialAidReportPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on View button (see specs/11-billing-menu.md).
  test.fixme(
    'views Financial Aid Report for a selected semester',
    { tag: ['@regression', '@billing', '@financial-aid-report'] },
    async ({ page, financialAidReportPage }) => {
      await financialAidReportPage.goto();
      await expect(page).toHaveURL(/\/financialaid\/report$/);
      await expect(financialAidReportPage.mainContainer).toBeVisible();
    },
  );
});
