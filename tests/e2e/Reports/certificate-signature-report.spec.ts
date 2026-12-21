import { expect, test } from '@fixtures';

test.describe('Certificate Signature Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Certificate Signature Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@certificate-signature-report'] },
    async ({ page, certificateSignatureReportPage }) => {
      await certificateSignatureReportPage.goto();

      await expect(page).toHaveURL(/certificate\/certificateSignatureReport$/);
      await expect(certificateSignatureReportPage.mainContainer).toBeVisible();
      await expect(certificateSignatureReportPage.signatureReportForm).toBeVisible();
    },
  );

  test(
    'generates Certificate Signature Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-signature-report'] },
    async ({ page, certificateSignatureReportPage }) => {
      await certificateSignatureReportPage.goto();
      const status = await certificateSignatureReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/certificate\/certificateSignatureReport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
