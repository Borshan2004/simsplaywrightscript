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

  // Blocked on missing id / data-testid attribute on submit button (see specs/10-curriculum-menu.md).
  test.fixme(
    'creates a new department',
    { tag: ['@regression', '@curriculum', '@add-new-departments'] },
    async ({ page, addNewDepartmentsPage }) => {
      await addNewDepartmentsPage.goto();
      await expect(page).toHaveURL(/\/department\/deptAdd\/0$/);
      await expect(addNewDepartmentsPage.departmentFormContainer).toBeVisible();
    },
  );
});
