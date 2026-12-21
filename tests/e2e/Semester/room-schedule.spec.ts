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

  test(
    'opens semester room schedule view for a selected semester',
    { tag: ['@regression', '@semester', '@room-schedule'] },
    async ({ page, roomSchedulePage }) => {
      await roomSchedulePage.goto();

      const [openResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/settings/semesterroomschedule') &&
            res.request().method() === 'POST',
          { timeout: 60_000 },
        ),
        roomSchedulePage.openScheduleForFirstSemester(),
      ]);

      expect(openResponse.status()).toBeLessThan(400);
      await expect(page).toHaveURL(/\/settings\/semesterroomschedule\/?$/);
    },
  );
});
