import { expect, test } from '@fixtures';

test.describe('Room Settings', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Room Settings page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@room-settings'] },
    async ({ page, roomSettingsPage }) => {
      await roomSettingsPage.goto();

      await expect(page).toHaveURL(/\/settings\/semesterroomlanding$/);
      await expect(roomSettingsPage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on room settings controls (see specs/09-semester-menu.md).
  test.fixme(
    'updates semester room settings',
    { tag: ['@regression', '@semester', '@room-settings'] },
    async ({ page, roomSettingsPage }) => {
      await roomSettingsPage.goto();
      await expect(page).toHaveURL(/\/settings\/semesterroomlanding$/);
      await expect(roomSettingsPage.mainContainer).toBeVisible();
    },
  );
});
