import { expect, test } from '@fixtures';

test.describe('Missing Grade Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Missing Grade Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@missing-grade-report'] },
    async ({ page, missingGradeReportPage }) => {
      await missingGradeReportPage.goto();

      await expect(page).toHaveURL(/report\/missinggrade$/);
      await expect(missingGradeReportPage.mainContainer).toBeVisible();
      await expect(missingGradeReportPage.dataTable).toBeVisible();
    },
  );
});
