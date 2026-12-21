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

  // Blocked on missing id / data-testid attributes on fee inputs and save button (see specs/10-curriculum-menu.md).
  test.fixme(
    'updates departmentwise course fees',
    { tag: ['@regression', '@curriculum', '@departmentwise-course-fees'] },
    async ({ page, departmentwiseCourseFeesPage }) => {
      await departmentwiseCourseFeesPage.goto();
      await expect(page).toHaveURL(/\/settings\/othercoursefees\/?$/);
      await expect(departmentwiseCourseFeesPage.courseFeesTable).toBeVisible();
    },
  );
});
