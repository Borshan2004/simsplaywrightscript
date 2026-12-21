import { faker } from '@faker-js/faker';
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

  test(
    'generates parent address labels',
    { tag: ['@regression', '@others', '@parent-address-label'] },
    async ({ page, parentAddressLabelPage }) => {
      const id = String(faker.number.int({ min: 1000000, max: 9999999 }));

      await parentAddressLabelPage.goto();

      const { httpStatus } = await parentAddressLabelPage.generateLabels(id, id);

      expect(httpStatus).toBeLessThan(400);
      await expect(page).toHaveURL(/\/common\/addresslabel$/);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
