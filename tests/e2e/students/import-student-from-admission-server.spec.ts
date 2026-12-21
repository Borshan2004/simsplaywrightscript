import { expect, test } from '@fixtures';

test.describe('Import New Student From Admission Server', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import New Student From Admission Server page with cached authenticated session',
    { tag: ['@smoke', '@students', '@import-student-from-admission-server'] },
    async ({ page, importStudentFromAdmissionServerPage }) => {
      await importStudentFromAdmissionServerPage.goto();

      await expect(page).toHaveURL(/\/control\/importfromserver$/);
      await expect(importStudentFromAdmissionServerPage.mainContainer).toBeVisible();
      await expect(importStudentFromAdmissionServerPage.importTypeSelect).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on studentNumber, semesterCode, and submit (see specs/14-students-remaining-menu.md).
  test.fixme(
    'imports student from admission server',
    { tag: ['@regression', '@students', '@import-student-from-admission-server'] },
    async ({ page, importStudentFromAdmissionServerPage }) => {
      await importStudentFromAdmissionServerPage.goto();
      await expect(page).toHaveURL(/\/control\/importfromserver$/);
      await expect(importStudentFromAdmissionServerPage.importTypeSelect).toBeVisible();
    },
  );
});
