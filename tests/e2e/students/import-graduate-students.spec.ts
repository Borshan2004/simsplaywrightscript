import { expect, test } from '@fixtures';

test.describe('Import Graduate Students', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import Graduate Students page with cached authenticated session',
    { tag: ['@smoke', '@students', '@import-graduate-students'] },
    async ({ page, importGraduateStudentsPage }) => {
      await importGraduateStudentsPage.goto();

      await expect(page).toHaveURL(/\/control\/gradstudent$/);
      await expect(importGraduateStudentsPage.importForm).toBeVisible();
    },
  );

  test(
    'prepares graduate students CSV upload without writing to live database',
    { tag: ['@regression', '@students', '@import-graduate-students'] },
    async ({ page, importGraduateStudentsPage }) => {
      await importGraduateStudentsPage.goto();
      await importGraduateStudentsPage.attachCsv('graduate-students.csv');

      await expect(page).toHaveURL(/\/control\/gradstudent$/);
      await expect(importGraduateStudentsPage.csvFileInput).toHaveValue(/graduate-students\.csv$/);
      await expect(importGraduateStudentsPage.saveButton).toBeVisible();
      await expect(importGraduateStudentsPage.saveButton).toBeEnabled();
    },
  );
});
