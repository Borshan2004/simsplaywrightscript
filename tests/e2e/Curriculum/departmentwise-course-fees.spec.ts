import { expect, test } from '@fixtures';

test.describe('Departmentwise Course Fees', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Departmentwise Course Fees page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@departmentwise-course-fees'] },
    async ({ page, departmentwiseCourseFeesPage }) => {
      await departmentwiseCourseFeesPage.goto();

      await expect(page).toHaveURL(/\/settings\/othercoursefees\/?$/);
      await expect(departmentwiseCourseFeesPage.mainContainer).toBeVisible();
      await expect(departmentwiseCourseFeesPage.courseFeesTable).toBeVisible();
    },
  );

  test(
    'updates departmentwise course fee draft values without writing to live database',
    { tag: ['@regression', '@curriculum', '@departmentwise-course-fees'] },
    async ({ page, departmentwiseCourseFeesPage }) => {
      await departmentwiseCourseFeesPage.goto();
      const program = await departmentwiseCourseFeesPage.editFirstCourseFeeDraft('15000.00');

      await expect(page).toHaveURL(/\/settings\/othercoursefees\/?$/);
      await expect(departmentwiseCourseFeesPage.firstCourseCodeInput).toBeVisible();
      await expect(departmentwiseCourseFeesPage.firstProgramSelect).toHaveValue(program);
      await expect(departmentwiseCourseFeesPage.firstCourseFeeInput).toHaveValue('15000.00');
      await expect(departmentwiseCourseFeesPage.saveButton).toBeVisible();
      await expect(departmentwiseCourseFeesPage.saveButton).toBeEnabled();
    },
  );
});
