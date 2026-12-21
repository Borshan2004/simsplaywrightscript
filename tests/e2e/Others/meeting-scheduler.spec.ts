import { expect, test } from '@fixtures';

test.describe('Meeting Scheduler', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Meeting Scheduler page with cached authenticated session',
    { tag: ['@smoke', '@others', '@meeting-scheduler'] },
    async ({ page, meetingSchedulerPage }) => {
      await meetingSchedulerPage.goto();

      await expect(page).toHaveURL(/\/common\/meeting$/);
      await expect(meetingSchedulerPage.meetingForm).toBeVisible();
      await expect(meetingSchedulerPage.toInput).toBeVisible();
      await expect(meetingSchedulerPage.dateInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on Meeting Scheduler submit button (see specs/12-others-menu.md).
  test.fixme(
    'schedules a meeting for participants',
    { tag: ['@regression', '@others', '@meeting-scheduler'] },
    async ({ page, meetingSchedulerPage }) => {
      await meetingSchedulerPage.goto();
      await expect(page).toHaveURL(/\/common\/meeting$/);
      await expect(meetingSchedulerPage.meetingForm).toBeVisible();
    },
  );
});
