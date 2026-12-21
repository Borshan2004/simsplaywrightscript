import { expect, test } from '@fixtures';

test.describe('Bar Code Reader', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Bar Code Reader page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@bar-code-reader'] },
    async ({ page, barCodeReaderPage }) => {
      await barCodeReaderPage.goto();

      await expect(page).toHaveURL(/\/common\/barcode$/);
      await expect(barCodeReaderPage.barCodeForm).toBeVisible();
      await expect(barCodeReaderPage.barcodeInput).toBeVisible();
    },
  );
});
