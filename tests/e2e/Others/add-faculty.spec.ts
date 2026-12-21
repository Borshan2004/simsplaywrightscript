import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Add Faculty', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add Faculty page with cached authenticated session',
    { tag: ['@smoke', '@others', '@add-faculty'] },
    async ({ page, addFacultyPage }) => {
      await addFacultyPage.goto();

      await expect(page).toHaveURL(/\/faculties\/facultiesform$/);
      await expect(addFacultyPage.firstNameInput).toBeVisible();
      await expect(addFacultyPage.submitButton).toBeVisible();
    },
  );

  test(
    'fills faculty details without writing to live database',
    { tag: ['@regression', '@others', '@add-faculty'] },
    async ({ page, addFacultyPage }) => {
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();
      const initial = faker.string.alpha({ length: 3, casing: 'upper' });
      const phone = `017${faker.string.numeric(8)}`;
      const email = faker.internet.email({ firstName, lastName }).toLowerCase();

      await addFacultyPage.goto();
      const { department, status, rank } = await addFacultyPage.fillFacultyDraft(
        firstName,
        lastName,
        initial,
        phone,
        email,
      );

      await expect(page).toHaveURL(/\/faculties\/facultiesform$/);
      await expect(addFacultyPage.firstNameInput).toHaveValue(firstName);
      await expect(addFacultyPage.lastNameInput).toHaveValue(lastName);
      await expect(addFacultyPage.departmentSelect).toHaveValue(department);
      await expect(addFacultyPage.statusSelect).toHaveValue(status);
      await expect(addFacultyPage.facultyNumberInput).toBeVisible();
      await expect(addFacultyPage.initialInput).toHaveValue(initial);
      await expect(addFacultyPage.rankSelect).toHaveValue(rank);
      await expect(addFacultyPage.genderMaleRadio).toBeChecked();
      await expect(addFacultyPage.facultyPhoneInput).toHaveValue(phone);
      await expect(addFacultyPage.facultyEmailInput).toHaveValue(email);
      await expect(addFacultyPage.submitButton).toBeVisible();
      await expect(addFacultyPage.submitButton).toBeEnabled();
    },
  );
});
