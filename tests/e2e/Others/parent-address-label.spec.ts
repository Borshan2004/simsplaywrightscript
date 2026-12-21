import { expect, test } from '@fixtures';

test.describe('Parent Address Label', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Parent Address Label page with cached authenticated session',
    { tag: ['@smoke', '@others', '@parent-address-label'] },
    async ({ page, parentAddressLabelPage }) => {
      await parentAddressLabelPage.goto();

      await expect(page).toHaveURL(/\/common\/addresslabel$/);
      await expect(parentAddressLabelPage.startIdInput).toBeVisible();
      await expect(parentAddressLabelPage.endIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on batch, status, and submit controls (see specs/12-others-menu.md).
  test.fixme(
    'generates parent address labels',
    { tag: ['@regression', '@others', '@parent-address-label'] },
    async ({ page, parentAddressLabelPage }) => {
      await parentAddressLabelPage.goto();
      await expect(page).toHaveURL(/\/common\/addresslabel$/);
      await expect(parentAddressLabelPage.startIdInput).toBeVisible();
    },
  );
});
