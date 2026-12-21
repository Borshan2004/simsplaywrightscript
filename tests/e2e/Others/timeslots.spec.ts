import { expect, test } from '@fixtures';

test.describe('Timeslots', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Timeslots page with cached authenticated session',
    { tag: ['@smoke', '@others', '@timeslots'] },
    async ({ page, timeslotsPage }) => {
      await timeslotsPage.goto();

      await expect(page).toHaveURL(/\/time_slot$/);
      await expect(timeslotsPage.timeslotListContainer).toBeVisible();
      await expect(timeslotsPage.addTimeslotContainer).toBeVisible();
    },
  );

  test(
    'displays timeslots grid and add timeslot trigger without mutating records',
    { tag: ['@regression', '@others', '@timeslots'] },
    async ({ page, timeslotsPage }) => {
      await timeslotsPage.goto();

      await expect(page).toHaveURL(/\/time_slot$/);
      await expect(timeslotsPage.timeslotGrid).toBeVisible();
      await expect(timeslotsPage.firstResultRow).toBeVisible();
      await expect(timeslotsPage.addTimeslotButton).toBeVisible();
      await expect(timeslotsPage.addTimeslotButton).toBeEnabled();
    },
  );
});
