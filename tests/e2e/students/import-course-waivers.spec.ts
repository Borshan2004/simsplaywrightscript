import { expect, test } from '@fixtures';

test.describe('Import Course Waivers', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import Course Waivers page with cached authenticated session',
    { tag: ['@smoke', '@students', '@import-course-waivers'] },
    async ({ page, importCourseWaiversPage }) => {
      await importCourseWaiversPage.goto();

      await expect(page).toHaveURL(/\/control\/importcoursewaiver$/);
      await expect(importCourseWaiversPage.importForm).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on csvfile and submit button (see specs/14-students-remaining-menu.md).
  test.fixme(
    'uploads course waivers CSV file',
    { tag: ['@regression', '@students', '@import-course-waivers'] },
    async ({ page, importCourseWaiversPage }) => {
      await importCourseWaiversPage.goto();
      await expect(page).toHaveURL(/\/control\/importcoursewaiver$/);
      await expect(importCourseWaiversPage.importForm).toBeVisible();
    },
  );
});
