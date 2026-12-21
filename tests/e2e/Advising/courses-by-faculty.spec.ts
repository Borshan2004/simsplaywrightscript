import { expect, test } from '@fixtures';

test.describe('Courses By Faculty', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Courses By Faculty page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@courses-by-faculty'] },
    async ({ page, coursesByFacultyPage }) => {
      await coursesByFacultyPage.goto();

      await expect(page).toHaveURL(/\/common\/offersByFaculty$/);
      await expect(coursesByFacultyPage.departmentCodeSelect).toBeVisible();
      await expect(coursesByFacultyPage.semesterCodeSelect).toBeVisible();
      await expect(coursesByFacultyPage.courseCodeSelect).toBeAttached();
      await expect(coursesByFacultyPage.facultyInitialSelect).toBeAttached();
    },
  );
});
