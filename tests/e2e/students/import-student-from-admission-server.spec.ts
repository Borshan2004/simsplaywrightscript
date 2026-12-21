import { faker } from '@faker-js/faker';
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

  test(
    'fills import from admission server request without writing to live database',
    { tag: ['@regression', '@students', '@import-student-from-admission-server'] },
    async ({ page, importStudentFromAdmissionServerPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await importStudentFromAdmissionServerPage.goto();
      await importStudentFromAdmissionServerPage.fillImportRequest(sampleStudentId, 'image', '263');

      await expect(page).toHaveURL(/\/control\/importfromserver$/);
      await expect(importStudentFromAdmissionServerPage.studentNumberInput).toHaveValue(
        sampleStudentId,
      );
      await expect(importStudentFromAdmissionServerPage.importTypeSelect).toHaveValue('image');
      await expect(importStudentFromAdmissionServerPage.semesterCodeInput).toHaveValue('263');
      await expect(importStudentFromAdmissionServerPage.submitButton).toBeVisible();
      await expect(importStudentFromAdmissionServerPage.submitButton).toBeEnabled();
    },
  );
});
