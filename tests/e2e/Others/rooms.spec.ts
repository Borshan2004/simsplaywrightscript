import { expect, test } from '@fixtures';

test.describe('Rooms', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Rooms page with cached authenticated session',
    { tag: ['@smoke', '@others', '@rooms'] },
    async ({ page, roomsPage }) => {
      await roomsPage.goto();

      await expect(page).toHaveURL(/\/room$/);
      await expect(roomsPage.resultsContainer).toBeVisible();
      await expect(roomsPage.roomCodeSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on grid checkboxes, pagination, and operator selects (see specs/12-others-menu.md).
  test.fixme(
    'searches rooms and updates room details',
    { tag: ['@regression', '@others', '@rooms'] },
    async ({ page, roomsPage }) => {
      await roomsPage.goto();
      await expect(page).toHaveURL(/\/room$/);
      await expect(roomsPage.resultsContainer).toBeVisible();
    },
  );
});
