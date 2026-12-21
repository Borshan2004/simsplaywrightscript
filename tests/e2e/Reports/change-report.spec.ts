import { expect, test } from '@fixtures';

test.describe('Change Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Change Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@change-report'] },
    async ({ page, changeReportPage }) => {
      await changeReportPage.goto();

      await expect(page).toHaveURL(/report\/changeReport$/);
      await expect(changeReportPage.mainContainer).toBeVisible();
      await expect(changeReportPage.dataTable).toBeVisible();
    },
  );

  test(
    'generates Change Report with selected filters',
    { tag: ['@regression', '@reports', '@change-report'] },
    async ({ page, changeReportPage }) => {
      await changeReportPage.goto();
      await changeReportPage.filterTable('a');
      await expect(page).toHaveURL(/report\/changeReport$/);
      await expect(changeReportPage.dataTable).toBeVisible();
      await expect(changeReportPage.searchInput).toHaveValue('a');
      await expect(changeReportPage.printButton).toBeVisible();
    },
  );
});
