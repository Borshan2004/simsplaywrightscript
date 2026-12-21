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

  // Blocked on 4 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Certificate Print Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-print-report'] },
    async ({ page, certificatePrintReportPage }) => {
      await certificatePrintReportPage.goto();
      await expect(page).toHaveURL(/certificate\/certificateReport$/);
      await expect(certificatePrintReportPage.mainContainer).toBeVisible();
    },
  );
});
