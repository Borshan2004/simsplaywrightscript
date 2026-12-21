import { expect, test } from '@fixtures';

test.describe('Room Booking', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Room Booking page with cached authenticated session',
    { tag: ['@smoke', '@others', '@room-booking'] },
    async ({ page, roomBookingPage }) => {
      await roomBookingPage.goto();

      await expect(page).toHaveURL(/\/room_booking\/?$/);
      await expect(roomBookingPage.bookingForm).toBeVisible();
      await expect(roomBookingPage.dateInput).toBeVisible();
      await expect(roomBookingPage.roomSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on Room Booking submit button (see specs/12-others-menu.md).
  test.fixme(
    'checks room availability and books a room',
    { tag: ['@regression', '@others', '@room-booking'] },
    async ({ page, roomBookingPage }) => {
      await roomBookingPage.goto();
      await expect(page).toHaveURL(/\/room_booking\/?$/);
      await expect(roomBookingPage.bookingForm).toBeVisible();
    },
  );
});
