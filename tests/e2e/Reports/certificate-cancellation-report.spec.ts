import { expect, test } from '@fixtures';

test.describe('Certificate Cancellation Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Certificate Cancellation Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@certificate-cancellation-report'] },
    async ({ page, certificateCancellationReportPage }) => {
      await certificateCancellationReportPage.goto();

      await expect(page).toHaveURL(/certificate\/certificateCancellationReport$/);
      await expect(certificateCancellationReportPage.mainContainer).toBeVisible();
      await expect(certificateCancellationReportPage.tableDataTable).toBeVisible();
    },
  );

  test(
    'generates Certificate Cancellation Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-cancellation-report'] },
    async ({ page, certificateCancellationReportPage }) => {
      await certificateCancellationReportPage.goto();
      const status = await certificateCancellationReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/certificate\/certificateCancellationReport\/?$/);
      await expect(certificateCancellationReportPage.tableDataTable).toBeVisible();
    },
  );
});
