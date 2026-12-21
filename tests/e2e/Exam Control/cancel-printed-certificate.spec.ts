import { faker } from '@faker-js/faker';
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

  test(
    'searches printed certificate by type and serial without cancelling',
    { tag: ['@regression', '@exam-control', '@cancel-printed-certificate'] },
    async ({ page, cancelPrintedCertificatePage }) => {
      const sampleSerial = faker.string.numeric(6);

      await cancelPrintedCertificatePage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/certificate/cancelCertificateSearch') &&
            res.request().method() === 'POST',
        ),
        cancelPrintedCertificatePage.searchCertificate(sampleSerial),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
