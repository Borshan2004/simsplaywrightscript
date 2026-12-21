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

  test(
    'views Financial Aid Report for a selected semester',
    { tag: ['@regression', '@billing', '@financial-aid-report'] },
    async ({ page, financialAidReportPage }) => {
      await financialAidReportPage.goto();
      const semester = await financialAidReportPage.viewReportForFirstSemester();

      await expect(page).toHaveURL(new RegExp(`/financialaid/report/${semester}$`));
      await expect(financialAidReportPage.mainContainer).toBeVisible();
    },
  );
});
