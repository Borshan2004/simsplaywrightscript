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

  test(
    'checks room availability without creating a booking',
    { tag: ['@regression', '@others', '@room-booking'] },
    async ({ page, roomBookingPage }) => {
      await roomBookingPage.goto();
      const room = await roomBookingPage.checkRoomAvailability();

      await expect(page).toHaveURL(/\/room_booking\/?$/);
      await expect(roomBookingPage.roomSelect).toHaveValue(room);
      await expect(roomBookingPage.myDashboardLink).toBeVisible();
      await expect(roomBookingPage.resultContainer).toBeAttached();
    },
  );
});
