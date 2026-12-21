import { expect, test } from '@fixtures';

test.describe('Bus Service', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Bus Service page with cached authenticated session',
    { tag: ['@smoke', '@others', '@bus-service'] },
    async ({ page, busServicePage }) => {
      await busServicePage.goto();

      await expect(page).toHaveURL(/\/busservice\/busservice$/);
      await expect(busServicePage.navMenu).toBeVisible();
    },
  );

  test(
    'navigates to Bus Service routes view',
    { tag: ['@regression', '@others', '@bus-service'] },
    async ({ page, busServicePage }) => {
      await busServicePage.goto();

      await expect(busServicePage.routesLink).toBeVisible();
      await expect(busServicePage.schedulesLink).toBeVisible();

      await busServicePage.openRoutes();

      await expect(page).toHaveURL(/\/busservice\/routes$/);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
