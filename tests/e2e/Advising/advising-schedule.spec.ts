import { faker } from '@faker-js/faker';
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

  test(
    'fills Advising Schedule fields without writing to live database',
    { tag: ['@regression', '@advising', '@advising-schedule'] },
    async ({ page, advisingSchedulePage }) => {
      const startId = faker.string.numeric(7);
      const endId = faker.string.numeric(7);
      const studentId = faker.string.numeric(7);

      await advisingSchedulePage.goto();
      const { batch, program } = await advisingSchedulePage.fillScheduleDraft(
        startId,
        endId,
        studentId,
        '2026-12-25',
        '09:00',
        '17:00',
      );

      await expect(page).toHaveURL(/\/control\/advschedule$/);
      await expect(advisingSchedulePage.batchSelect).toHaveValue(batch);
      await expect(advisingSchedulePage.programSelect).toHaveValue(program);
      await expect(advisingSchedulePage.startIdInput).toHaveValue(startId);
      await expect(advisingSchedulePage.endIdInput).toHaveValue(endId);
      await expect(advisingSchedulePage.studentIdInput).toHaveValue(studentId);
      await expect(advisingSchedulePage.saveButton).toBeVisible();
      await expect(advisingSchedulePage.saveButton).toBeEnabled();
    },
  );
});
