import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Add New Semester', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add New Semester page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@add-new-semester'] },
    async ({ page, addNewSemesterPage }) => {
      await addNewSemesterPage.goto();

      await expect(page).toHaveURL(/\/semester\/add$/);
      await expect(addNewSemesterPage.semesterFormContainer).toBeVisible();
      await expect(addNewSemesterPage.semesterNameSelect).toBeVisible();
      await expect(addNewSemesterPage.semesterYearSelect).toBeVisible();
      await expect(addNewSemesterPage.semesterCodeInput).toBeVisible();
      await expect(addNewSemesterPage.specialNotesTextarea).toBeVisible();
      await expect(addNewSemesterPage.semesterStartDateInput).toBeVisible();
      await expect(addNewSemesterPage.semesterEndDateInput).toBeVisible();
    },
  );

  test(
    'fills Add New Semester fields without writing to live database',
    { tag: ['@regression', '@semester', '@add-new-semester'] },
    async ({ page, addNewSemesterPage }) => {
      const code = faker.string.numeric(3);

      await addNewSemesterPage.goto();
      const { name, year } = await addNewSemesterPage.fillSemesterDraft(
        code,
        'Automated semester draft notes',
        '2027-01-10',
        '2027-04-30',
      );

      await expect(page).toHaveURL(/\/semester\/add$/);
      await expect(addNewSemesterPage.semesterNameSelect).toHaveValue(name);
      await expect(addNewSemesterPage.semesterYearSelect).toHaveValue(year);
      await expect(addNewSemesterPage.semesterCodeInput).toHaveValue(code);
      await expect(addNewSemesterPage.firstDepartmentCheckbox).toBeChecked();
      await expect(addNewSemesterPage.saveButton).toBeVisible();
      await expect(addNewSemesterPage.saveButton).toBeEnabled();
    },
  );
});
