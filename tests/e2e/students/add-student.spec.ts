import { expect, test } from '@fixtures';
import { buildNewStudentData } from '@data/factories/student.factory';

test.describe('Add New Student', () => {
  test.slow();

  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add New Student form with cached authenticated session',
    { tag: ['@smoke', '@students', '@add-student'] },
    async ({ page, addStudentPage }) => {
      await addStudentPage.goto();

      await expect(page).toHaveURL(/\/students\/insert_new_student$/);
      await expect(addStudentPage.photoFileInput).toBeVisible();
      await expect(addStudentPage.studentNumberInput).toBeVisible();
      await expect(addStudentPage.studentStatusSelect).toBeVisible();
      await expect(addStudentPage.studentDepartmentSelect).toBeVisible();
      await expect(addStudentPage.firstNameInput).toBeVisible();
      await expect(addStudentPage.mobileNumberInput).toBeVisible();
      await expect(addStudentPage.mailingAddressTextarea).toBeVisible();
      await expect(addStudentPage.fatherNameInput).toBeVisible();
      await expect(addStudentPage.motherNameInput).toBeVisible();
      await expect(addStudentPage.parentPhoneInput).toBeVisible();
      await expect(addStudentPage.submitButton).toBeVisible();
    },
  );

  test(
    'fills out Add New Student form and submits',
    { tag: ['@regression', '@students', '@add-student'] },
    async ({ page, addStudentPage }) => {
      const studentData = buildNewStudentData();

      await addStudentPage.goto();
      await addStudentPage.fillStudentForm(studentData);

      await expect(addStudentPage.studentNumberInput).toHaveValue(studentData.studentNumber);
      await expect(addStudentPage.firstNameInput).toHaveValue(studentData.firstName);
      await expect(addStudentPage.mobileNumberInput).toHaveValue(studentData.mobileNumber);

      const [submitResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/students/insertionupdate/0') &&
            res.request().method() === 'POST',
          { timeout: 60_000 },
        ),
        addStudentPage.submit(),
      ]);

      expect(submitResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
