import { expect, test } from '@fixtures';

test.describe('Room Schedule', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Room Schedule page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@room-schedule'] },
    async ({ page, roomSchedulePage }) => {
      await roomSchedulePage.goto();

      await expect(page).toHaveURL(/\/settings\/roomschedulelanding$/);
      await expect(roomSchedulePage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on room schedule controls (see specs/09-semester-menu.md).
  test.fixme(
    'views semester room schedule',
    { tag: ['@regression', '@semester', '@room-schedule'] },
    async ({ page, roomSchedulePage }) => {
      await roomSchedulePage.goto();
      await expect(page).toHaveURL(/\/settings\/roomschedulelanding$/);
      await expect(roomSchedulePage.mainContainer).toBeVisible();
    },
  );
});
