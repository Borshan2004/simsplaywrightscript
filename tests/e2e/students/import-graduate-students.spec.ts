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

  // Blocked on missing id / data-testid attributes on csvfile and submit button (see specs/14-students-remaining-menu.md).
  test.fixme(
    'uploads graduate students CSV file',
    { tag: ['@regression', '@students', '@import-graduate-students'] },
    async ({ page, importGraduateStudentsPage }) => {
      await importGraduateStudentsPage.goto();
      await expect(page).toHaveURL(/\/control\/gradstudent$/);
      await expect(importGraduateStudentsPage.importForm).toBeVisible();
    },
  );
});
