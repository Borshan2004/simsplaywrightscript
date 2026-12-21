import { expect, test } from '@fixtures';

test.describe('Class Attendance', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Class Attendance page with cached authenticated session',
    { tag: ['@smoke', '@students', '@class-attendance'] },
    async ({ page, classAttendancePage }) => {
      await page.setDefaultNavigationTimeout(60_000);
      await classAttendancePage.goto();

      await expect(page).toHaveURL(/\/students\/studentAttendance$/);
      await expect(classAttendancePage.mainContainer).toBeVisible();
    },
  );

  test(
    'searches class attendance by semester, course, and section',
    { tag: ['@regression', '@students', '@class-attendance'] },
    async ({ page, classAttendancePage }) => {
      await classAttendancePage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/students/getStudentAttendance') &&
            res.request().method() === 'POST',
        ),
        classAttendancePage.searchAttendance('CSE115', '1'),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
      await expect(classAttendancePage.mainContainer).toBeVisible();
    },
  );
});
