import { expect, test } from '@fixtures';

test.describe('Import New Students', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import New Students page with cached authenticated session',
    { tag: ['@smoke', '@students', '@import-new-students'] },
    async ({ page, importNewStudentsPage }) => {
      await importNewStudentsPage.goto();

      await expect(page).toHaveURL(/\/control\/newstudent$/);
      await expect(importNewStudentsPage.importForm).toBeVisible();
      await expect(importNewStudentsPage.tableSelect).toBeVisible();
      await expect(importNewStudentsPage.fieldsSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on csvfile and submit button (see specs/14-students-remaining-menu.md).
  test.fixme(
    'uploads new student CSV file',
    { tag: ['@regression', '@students', '@import-new-students'] },
    async ({ page, importNewStudentsPage }) => {
      await importNewStudentsPage.goto();
      await expect(page).toHaveURL(/\/control\/newstudent$/);
      await expect(importNewStudentsPage.importForm).toBeVisible();
    },
  );
});
