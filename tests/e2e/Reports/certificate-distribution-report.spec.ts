import { expect, test } from '@fixtures';

test.describe('Certificate Distribution Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Certificate Distribution Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@certificate-distribution-report'] },
    async ({ page, certificateDistributionReportPage }) => {
      await certificateDistributionReportPage.goto();

      await expect(page).toHaveURL(/certificate\/certificateDistributionReport$/);
      await expect(certificateDistributionReportPage.mainContainer).toBeVisible();
      await expect(certificateDistributionReportPage.distributioneReportForm).toBeVisible();
      await expect(certificateDistributionReportPage.certificateTypeSelect).toBeVisible();
      await expect(certificateDistributionReportPage.convocationSelect).toBeVisible();
      await expect(certificateDistributionReportPage.degreeNameSelect).toBeVisible();
      await expect(certificateDistributionReportPage.daterangeInput).toBeAttached();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Certificate Distribution Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-distribution-report'] },
    async ({ page, certificateDistributionReportPage }) => {
      await certificateDistributionReportPage.goto();
      await expect(page).toHaveURL(/certificate\/certificateDistributionReport$/);
      await expect(certificateDistributionReportPage.mainContainer).toBeVisible();
    },
  );
});
