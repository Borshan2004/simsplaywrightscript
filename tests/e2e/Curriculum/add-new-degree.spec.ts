import { expect, test } from '@fixtures';

test.describe('Add New Degree', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add New Degree page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@add-new-degree'] },
    async ({ page, addNewDegreePage }) => {
      await addNewDegreePage.goto();

      await expect(page).toHaveURL(/\/degree\/degreeAdd\/0$/);
      await expect(addNewDegreePage.degreeFormContainer).toBeVisible();
      await expect(addNewDegreePage.degreeNameInput).toBeVisible();
      await expect(addNewDegreePage.departmentSelect).toBeVisible();
      await expect(addNewDegreePage.degreeDescriptionTextarea).toBeVisible();
      await expect(addNewDegreePage.degreeShortNameInput).toBeVisible();
      await expect(addNewDegreePage.totalCreditInput).toBeVisible();
      await expect(addNewDegreePage.probationMarginInput).toBeVisible();
      await expect(addNewDegreePage.degreeSalutationInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on submit/reset controls (see specs/10-curriculum-menu.md).
  test.fixme(
    'creates a new degree',
    { tag: ['@regression', '@curriculum', '@add-new-degree'] },
    async ({ page, addNewDegreePage }) => {
      await addNewDegreePage.goto();
      await expect(page).toHaveURL(/\/degree\/degreeAdd\/0$/);
      await expect(addNewDegreePage.degreeFormContainer).toBeVisible();
    },
  );
});
