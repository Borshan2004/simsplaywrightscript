import { expect, test } from '@fixtures';

test.describe('Advising Schedule', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Schedule page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-schedule'] },
    async ({ page, advisingSchedulePage }) => {
      await advisingSchedulePage.goto();

      await expect(page).toHaveURL(/\/control\/advschedule$/);
      await expect(advisingSchedulePage.scheduleForm).toBeVisible();
      await expect(advisingSchedulePage.batchSelect).toBeVisible();
      await expect(advisingSchedulePage.programSelect).toBeVisible();
      await expect(advisingSchedulePage.startIdInput).toBeVisible();
      await expect(advisingSchedulePage.endIdInput).toBeVisible();
      await expect(advisingSchedulePage.studentIdInput).toBeVisible();
      await expect(advisingSchedulePage.dateInput).toBeVisible();
      await expect(advisingSchedulePage.startTimeInput).toBeVisible();
      await expect(advisingSchedulePage.endTimeInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on submit button (see specs/08-advising-menu.md).
  test.fixme(
    'creates an Advising Schedule entry',
    { tag: ['@regression', '@advising', '@advising-schedule'] },
    async ({ page, advisingSchedulePage }) => {
      await advisingSchedulePage.goto();
      await expect(page).toHaveURL(/\/control\/advschedule$/);
      await expect(advisingSchedulePage.scheduleForm).toBeVisible();
    },
  );
});
