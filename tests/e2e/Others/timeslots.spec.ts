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

  // Blocked on missing id / data-testid attributes on Add Time Slot link, row checkboxes, and grid pagination (see specs/12-others-menu.md).
  test.fixme(
    'adds and manages timeslots',
    { tag: ['@regression', '@others', '@timeslots'] },
    async ({ page, timeslotsPage }) => {
      await timeslotsPage.goto();
      await expect(page).toHaveURL(/\/time_slot$/);
      await expect(timeslotsPage.timeslotListContainer).toBeVisible();
    },
  );
});
