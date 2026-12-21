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

  // Blocked on missing id / data-testid attributes on semesterCode, course, section, and Search button (see specs/14-students-remaining-menu.md).
  test.fixme(
    'searches class attendance by semester, course, and section',
    { tag: ['@regression', '@students', '@class-attendance'] },
    async ({ page, classAttendancePage }) => {
      await classAttendancePage.goto();
      await expect(page).toHaveURL(/\/students\/studentAttendance$/);
      await expect(classAttendancePage.mainContainer).toBeVisible();
    },
  );
});
