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

  // Blocked on missing id / data-testid attributes on csvfile and submit button (see specs/14-students-remaining-menu.md).
  test.fixme(
    'uploads pre-advised courses CSV file',
    { tag: ['@regression', '@students', '@import-pre-advised-courses'] },
    async ({ page, importPreAdvisedCoursesPage }) => {
      await importPreAdvisedCoursesPage.goto();
      await expect(page).toHaveURL(/\/control\/importpreadvising$/);
      await expect(importPreAdvisedCoursesPage.importForm).toBeVisible();
    },
  );
});
