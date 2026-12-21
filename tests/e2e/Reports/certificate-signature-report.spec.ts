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

  // Blocked on 4 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Certificate Signature Report with selected filters',
    { tag: ['@regression', '@reports', '@certificate-signature-report'] },
    async ({ page, certificateSignatureReportPage }) => {
      await certificateSignatureReportPage.goto();
      await expect(page).toHaveURL(/certificate\/certificateSignatureReport$/);
      await expect(certificateSignatureReportPage.mainContainer).toBeVisible();
    },
  );
});
