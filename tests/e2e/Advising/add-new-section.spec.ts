import { expect, test } from '@fixtures';

test.describe('Add New Section', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add New Section page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@add-new-section'] },
    async ({ page, addNewSectionPage }) => {
      await addNewSectionPage.goto();

      await expect(page).toHaveURL(/\/common\/addsection$/);
      await expect(addNewSectionPage.sectionTable).toBeVisible();
      await expect(addNewSectionPage.addButton).toBeVisible();
    },
  );

  test(
    'fills new section fields and appends a section row without writing to live database',
    { tag: ['@regression', '@advising', '@add-new-section'] },
    async ({ page, addNewSectionPage }) => {
      await addNewSectionPage.goto();

      const initialRows = await addNewSectionPage.courseInputs.count();
      const semester = await addNewSectionPage.fillFirstRowAndAddRow('CSE115', '99', 'TBA', '40');

      await expect(page).toHaveURL(/\/common\/addsection$/);
      await expect(addNewSectionPage.semesterSelect).toHaveValue(semester);
      await expect(addNewSectionPage.firstCourseInput).toHaveValue('CSE115');
      await expect(addNewSectionPage.firstSectionInput).toHaveValue('99');
      await expect(addNewSectionPage.firstFacultyInput).toHaveValue('TBA');
      await expect(addNewSectionPage.firstCountsInput).toHaveValue('40');
      expect(await addNewSectionPage.courseInputs.count()).toBeGreaterThan(initialRows);
      await expect(addNewSectionPage.saveButton).toBeVisible();
    },
  );
});
