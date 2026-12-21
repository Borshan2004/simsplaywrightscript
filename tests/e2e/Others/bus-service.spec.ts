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

  // Blocked on missing content-level id / data-testid attributes on Bus Service page (see specs/12-others-menu.md).
  test.fixme(
    'manages bus service routes and schedules',
    { tag: ['@regression', '@others', '@bus-service'] },
    async ({ page, busServicePage }) => {
      await busServicePage.goto();
      await expect(page).toHaveURL(/\/busservice\/busservice$/);
      await expect(busServicePage.navMenu).toBeVisible();
    },
  );
});
