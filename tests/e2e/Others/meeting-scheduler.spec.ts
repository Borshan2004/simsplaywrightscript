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

  test(
    'checks participant free time in Meeting Scheduler',
    { tag: ['@regression', '@others', '@meeting-scheduler'] },
    async ({ page, meetingSchedulerPage }) => {
      await meetingSchedulerPage.goto();
      await meetingSchedulerPage.checkFreeTime('test7', '12/22/2026');

      await expect(page).toHaveURL(/\/common\/meeting$/);
      await expect(meetingSchedulerPage.toInput).toHaveValue('test7');
      await expect(meetingSchedulerPage.dateInput).toHaveValue('12/22/2026');
      await expect(meetingSchedulerPage.resultContainer).toBeAttached();
    },
  );
});
