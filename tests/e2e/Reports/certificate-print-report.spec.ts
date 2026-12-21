import { expect, test } from '@fixtures';

test.describe('Certificate Print Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Certificate Print Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@certificate-print-report'] },
    async ({ page, certificatePrintReportPage }) => {
      await certificatePrintReportPage.goto();

      await expect(page).toHaveURL(/certificate\/certificateReport$/);
      await expect(certificatePrintReportPage.mainContainer).toBeVisible();
      await expect(certificatePrintReportPage.startDateInput).toBeVisible();
      await expect(certificatePrintReportPage.endDateInput).toBeVisible();
    },
  );

  test(
    'generates Certificate Print Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-print-report'] },
    async ({ page, certificatePrintReportPage }) => {
      await certificatePrintReportPage.goto();
      const status = await certificatePrintReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/certificate\/certificateReport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
