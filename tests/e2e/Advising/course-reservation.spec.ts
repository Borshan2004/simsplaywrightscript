import { expect, test } from '@fixtures';

test.describe('Course Reservation', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'navigates to Course Reservation route with cached authenticated session',
    { tag: ['@smoke', '@advising', '@course-reservation'] },
    async ({ page, courseReservationPage }) => {
      await courseReservationPage.goto();

      await expect(page).toHaveURL(/\/report\/editcourserestriction$/);
    },
  );

  // Feature is currently disabled on the server ("This Feature has been disabled for").
  test.fixme(
    'manages course reservation restrictions',
    { tag: ['@regression', '@advising', '@course-reservation'] },
    async ({ page, courseReservationPage }) => {
      await courseReservationPage.goto();
      await expect(page).toHaveURL(/\/report\/editcourserestriction$/);
    },
  );
});
