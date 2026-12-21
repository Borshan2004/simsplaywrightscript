import { expect, test } from '@fixtures';

test.describe('Final Exam', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Final Exam page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@final-exam'] },
    async ({ page, finalExamPage }) => {
      await finalExamPage.goto();

      await expect(page).toHaveURL(/\/common\/finalexam$/);
      await expect(finalExamPage.conflictForm).toBeVisible();
      await expect(finalExamPage.examDateInput).toBeVisible();
      await expect(finalExamPage.startHourSelect).toBeVisible();
      await expect(finalExamPage.startMinSelect).toBeVisible();
      await expect(finalExamPage.startAmPmSelect).toBeVisible();
      await expect(finalExamPage.endHourSelect).toBeVisible();
      await expect(finalExamPage.endMinSelect).toBeVisible();
      await expect(finalExamPage.endAmPmSelect).toBeVisible();
    },
  );

  test(
    'checks final exam schedule conflicts without saving changes',
    { tag: ['@regression', '@semester', '@final-exam'] },
    async ({ page, finalExamPage }) => {
      await finalExamPage.goto();

      const [conflictResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/checkconflictforexam') && res.request().method() === 'POST',
        ),
        finalExamPage.checkScheduleConflict('2027-01-15', 'CSE115', '1'),
      ]);

      expect(conflictResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
