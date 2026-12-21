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

  // Blocked on missing id / data-testid attributes on title, gender, joinedOn, address, and contact fields (see specs/12-others-menu.md).
  test.fixme(
    'fills faculty details and submits form',
    { tag: ['@regression', '@others', '@add-faculty'] },
    async ({ page, addFacultyPage }) => {
      await addFacultyPage.goto();
      await expect(page).toHaveURL(/\/faculties\/facultiesform$/);
      await expect(addFacultyPage.firstNameInput).toBeVisible();
    },
  );
});
