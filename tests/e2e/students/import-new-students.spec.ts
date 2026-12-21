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

  test(
    'prepares new student CSV upload without writing to live database',
    { tag: ['@regression', '@students', '@import-new-students'] },
    async ({ page, importNewStudentsPage }) => {
      await importNewStudentsPage.goto();
      await importNewStudentsPage.selectFieldAndAttachCsv('studentNumber', 'new-students.csv');

      await expect(page).toHaveURL(/\/control\/newstudent$/);
      await expect(importNewStudentsPage.tableSelect).toHaveValue('studentNumber');
      await expect(importNewStudentsPage.csvFileInput).toHaveValue(/new-students\.csv$/);
      await expect(importNewStudentsPage.saveButton).toBeVisible();
      await expect(importNewStudentsPage.saveButton).toBeEnabled();
    },
  );
});
