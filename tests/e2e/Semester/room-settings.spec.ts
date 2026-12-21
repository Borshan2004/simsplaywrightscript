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

  test(
    'opens semester room settings view for a selected semester',
    { tag: ['@regression', '@semester', '@room-settings'] },
    async ({ page, roomSettingsPage }) => {
      await roomSettingsPage.goto();

      const [openResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/settings/semesterroom') && res.request().method() === 'POST',
        ),
        roomSettingsPage.openSettingsForFirstSemester(),
      ]);

      expect(openResponse.status()).toBeLessThan(400);
      await expect(page).toHaveURL(/\/settings\/semesterroom\/?$/);
    },
  );
});
