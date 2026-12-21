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

  // Blocked on missing id / data-testid attributes on remaining date/submit controls (see specs/09-semester-menu.md).
  test.fixme(
    'creates a new semester',
    { tag: ['@regression', '@semester', '@add-new-semester'] },
    async ({ page, addNewSemesterPage }) => {
      await addNewSemesterPage.goto();
      await expect(page).toHaveURL(/\/semester\/add$/);
      await expect(addNewSemesterPage.semesterFormContainer).toBeVisible();
    },
  );
});
