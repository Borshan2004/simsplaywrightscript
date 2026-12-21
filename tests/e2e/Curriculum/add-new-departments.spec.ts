import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Add New Departments', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add New Departments page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@add-new-departments'] },
    async ({ page, addNewDepartmentsPage }) => {
      await addNewDepartmentsPage.goto();

      await expect(page).toHaveURL(/\/department\/deptAdd\/0$/);
      await expect(addNewDepartmentsPage.departmentFormContainer).toBeVisible();
      await expect(addNewDepartmentsPage.departmentCodeInput).toBeVisible();
      await expect(addNewDepartmentsPage.departmentNameInput).toBeVisible();
      await expect(addNewDepartmentsPage.departmentSalutationInput).toBeVisible();
      await expect(addNewDepartmentsPage.departmentChairEmailInput).toBeVisible();
    },
  );

  test(
    'fills Add New Departments fields without writing to live database',
    { tag: ['@regression', '@curriculum', '@add-new-departments'] },
    async ({ page, addNewDepartmentsPage }) => {
      const code = faker.string.alpha({ length: 3, casing: 'upper' });
      const name = `Department of ${faker.word.noun()}`;
      const chairEmail = faker.internet.email().toLowerCase();

      await addNewDepartmentsPage.goto();
      await addNewDepartmentsPage.fillDepartmentDraft(code, name, 'Chair', chairEmail);

      await expect(page).toHaveURL(/\/department\/deptAdd\/0$/);
      await expect(addNewDepartmentsPage.departmentCodeInput).toHaveValue(code);
      await expect(addNewDepartmentsPage.departmentNameInput).toHaveValue(name);
      await expect(addNewDepartmentsPage.departmentSalutationInput).toHaveValue('Chair');
      await expect(addNewDepartmentsPage.departmentChairEmailInput).toHaveValue(chairEmail);
      await expect(addNewDepartmentsPage.saveButton).toBeVisible();
      await expect(addNewDepartmentsPage.saveButton).toBeEnabled();
    },
  );
});
