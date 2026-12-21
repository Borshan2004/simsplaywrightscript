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

  test(
    'prepares course waivers CSV upload without writing to live database',
    { tag: ['@regression', '@students', '@import-course-waivers'] },
    async ({ page, importCourseWaiversPage }) => {
      await importCourseWaiversPage.goto();
      await importCourseWaiversPage.attachCsv('course-waivers.csv');

      await expect(page).toHaveURL(/\/control\/importcoursewaiver$/);
      await expect(importCourseWaiversPage.csvFileInput).toHaveValue(/course-waivers\.csv$/);
      await expect(importCourseWaiversPage.saveButton).toBeVisible();
      await expect(importCourseWaiversPage.saveButton).toBeEnabled();
    },
  );
});
