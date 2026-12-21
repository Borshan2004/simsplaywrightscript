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

  test(
    'generates Certificate Distribution Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-distribution-report'] },
    async ({ page, certificateDistributionReportPage }) => {
      await certificateDistributionReportPage.goto();
      const status = await certificateDistributionReportPage.submitDistributionReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/certificate\/certificateDistributionReport$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
