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

  test(
    'generates Convocation Brochure Report with selected filters',
    { tag: ['@regression', '@reports', '@convocation-brochure-report'] },
    async ({ page, convocationBrochureReportPage }) => {
      await convocationBrochureReportPage.goto();
      const status = await convocationBrochureReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/convocation\/brochureReport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
