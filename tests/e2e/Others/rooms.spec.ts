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

  test(
    'searches rooms by multimedia availability and sort order',
    { tag: ['@regression', '@others', '@rooms'] },
    async ({ roomsPage }) => {
      await roomsPage.goto();
      await roomsPage.searchRoomsWithMultimedia('Yes', 'roomCode', 'DESC');

      await expect(roomsPage.closeDetailedSearchButton).toBeVisible();
      await expect(roomsPage.multimediaSelect).toHaveValue('Yes');
      await expect(roomsPage.sortOrderSelect).toHaveValue('DESC');
      await expect(roomsPage.resultsContainer).toBeVisible();
    },
  );
});
