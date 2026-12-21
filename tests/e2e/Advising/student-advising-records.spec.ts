import { expect, test } from '@fixtures';

test.describe('Student Advising Records', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Student Advising Records page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@student-advising-records'] },
    async ({ page, studentAdvisingRecordsPage }) => {
      await studentAdvisingRecordsPage.goto();

      await expect(page).toHaveURL(/\/common\/advising$/);
      await expect(studentAdvisingRecordsPage.advisingForm).toBeVisible();
      await expect(studentAdvisingRecordsPage.studentIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on search/submit controls (see specs/08-advising-menu.md).
  test.fixme(
    'searches student advising records by student ID',
    { tag: ['@regression', '@advising', '@student-advising-records'] },
    async ({ page, studentAdvisingRecordsPage }) => {
      await studentAdvisingRecordsPage.goto();
      await expect(page).toHaveURL(/\/common\/advising$/);
      await expect(studentAdvisingRecordsPage.advisingForm).toBeVisible();
    },
  );
});
