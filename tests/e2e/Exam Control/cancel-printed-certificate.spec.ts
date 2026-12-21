import { expect, test } from '@fixtures';

test.describe('Cancel Printed Certificate', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Cancel Printed Certificate page with cached authenticated session',
    { tag: ['@smoke', '@exam-control', '@cancel-printed-certificate'] },
    async ({ page, cancelPrintedCertificatePage }) => {
      await cancelPrintedCertificatePage.goto();

      await expect(page).toHaveURL(/\/certificate\/cancelCertificateView$/);
      await expect(cancelPrintedCertificatePage.mainContainer).toBeVisible();
      await expect(cancelPrintedCertificatePage.certificateTypeSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on certificateSerial input and View button (see specs/14-exam-control-menu.md).
  test.fixme(
    'searches and cancels a printed certificate',
    { tag: ['@regression', '@exam-control', '@cancel-printed-certificate'] },
    async ({ page, cancelPrintedCertificatePage }) => {
      await cancelPrintedCertificatePage.goto();
      await expect(page).toHaveURL(/\/certificate\/cancelCertificateView$/);
      await expect(cancelPrintedCertificatePage.mainContainer).toBeVisible();
    },
  );
});
