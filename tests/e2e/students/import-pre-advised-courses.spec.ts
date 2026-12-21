import { expect, test } from '@fixtures';

test.describe('Import Pre-advised Courses', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import Pre-advised Courses page with cached authenticated session',
    { tag: ['@smoke', '@students', '@import-pre-advised-courses'] },
    async ({ page, importPreAdvisedCoursesPage }) => {
      await importPreAdvisedCoursesPage.goto();

      await expect(page).toHaveURL(/\/control\/importpreadvising$/);
      await expect(importPreAdvisedCoursesPage.importForm).toBeVisible();
    },
  );

  test(
    'prepares pre-advised courses CSV upload without writing to live database',
    { tag: ['@regression', '@students', '@import-pre-advised-courses'] },
    async ({ page, importPreAdvisedCoursesPage }) => {
      await importPreAdvisedCoursesPage.goto();
      await importPreAdvisedCoursesPage.attachCsv('pre-advised-courses.csv');

      await expect(page).toHaveURL(/\/control\/importpreadvising$/);
      await expect(importPreAdvisedCoursesPage.csvFileInput).toHaveValue(
        /pre-advised-courses\.csv$/,
      );
      await expect(importPreAdvisedCoursesPage.saveButton).toBeVisible();
      await expect(importPreAdvisedCoursesPage.saveButton).toBeEnabled();
    },
  );
});
