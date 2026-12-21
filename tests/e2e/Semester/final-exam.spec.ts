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

  // Blocked on missing id / data-testid attributes on remaining exam controls (see specs/09-semester-menu.md).
  test.fixme(
    'checks final exam schedule conflicts',
    { tag: ['@regression', '@semester', '@final-exam'] },
    async ({ page, finalExamPage }) => {
      await finalExamPage.goto();
      await expect(page).toHaveURL(/\/common\/finalexam$/);
      await expect(finalExamPage.conflictForm).toBeVisible();
    },
  );
});
