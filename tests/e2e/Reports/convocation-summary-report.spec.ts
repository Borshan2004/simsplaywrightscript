import { expect, test } from '@fixtures';

test.describe('Convocation Summary Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Convocation Summary Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@convocation-summary-report'] },
    async ({ page, convocationSummaryReportPage }) => {
      await convocationSummaryReportPage.goto();

      await expect(page).toHaveURL(/convocation\/summaryReport$/);
      await expect(convocationSummaryReportPage.mainContainer).toBeVisible();
      await expect(convocationSummaryReportPage.form).toBeVisible();
      await expect(convocationSummaryReportPage.yearSelect).toBeVisible();
      await expect(convocationSummaryReportPage.convocationSelect).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Convocation Summary Report with selected filters',
    { tag: ['@regression', '@reports', '@convocation-summary-report'] },
    async ({ page, convocationSummaryReportPage }) => {
      await convocationSummaryReportPage.goto();
      await expect(page).toHaveURL(/convocation\/summaryReport$/);
      await expect(convocationSummaryReportPage.mainContainer).toBeVisible();
    },
  );
});
