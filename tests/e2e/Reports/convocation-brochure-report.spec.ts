import { expect, test } from '@fixtures';

test.describe('Convocation Brochure Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Convocation Brochure Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@convocation-brochure-report'] },
    async ({ page, convocationBrochureReportPage }) => {
      await convocationBrochureReportPage.goto();

      await expect(page).toHaveURL(/convocation\/brochureReport$/);
      await expect(convocationBrochureReportPage.mainContainer).toBeVisible();
      await expect(convocationBrochureReportPage.form).toBeVisible();
      await expect(convocationBrochureReportPage.yearSelect).toBeVisible();
      await expect(convocationBrochureReportPage.convocationSelect).toBeVisible();
      await expect(convocationBrochureReportPage.degreeCodeSelect).toBeVisible();
      await expect(convocationBrochureReportPage.majorSelect).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Convocation Brochure Report with selected filters',
    { tag: ['@regression', '@reports', '@convocation-brochure-report'] },
    async ({ page, convocationBrochureReportPage }) => {
      await convocationBrochureReportPage.goto();
      await expect(page).toHaveURL(/convocation\/brochureReport$/);
      await expect(convocationBrochureReportPage.mainContainer).toBeVisible();
    },
  );
});
