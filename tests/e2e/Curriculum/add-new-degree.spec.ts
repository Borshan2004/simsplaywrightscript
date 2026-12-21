import { faker } from '@faker-js/faker';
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

  test(
    'fills Add New Degree fields without writing to live database',
    { tag: ['@regression', '@curriculum', '@add-new-degree'] },
    async ({ page, addNewDegreePage }) => {
      const degreeName = `B.S. in ${faker.word.noun()}`;
      const shortName = faker.string.alpha({ length: 4, casing: 'upper' });
      const code = faker.string.numeric(3);

      await addNewDegreePage.goto();
      const department = await addNewDegreePage.fillDegreeDraft(
        degreeName,
        'Automated degree draft description',
        shortName,
        '130',
        '2.00',
        code,
        'Bachelor',
      );

      await expect(page).toHaveURL(/\/degree\/degreeAdd\/0$/);
      await expect(addNewDegreePage.degreeNameInput).toHaveValue(degreeName);
      await expect(addNewDegreePage.departmentSelect).toHaveValue(department);
      await expect(addNewDegreePage.degreeLevelGraduateRadio).toBeChecked();
      await expect(addNewDegreePage.degreeShortNameInput).toHaveValue(shortName);
      await expect(addNewDegreePage.degreeCodeInput).toHaveValue(code);
      await expect(addNewDegreePage.saveButton).toBeVisible();
      await expect(addNewDegreePage.saveButton).toBeEnabled();
    },
  );
});
