import { expect, test } from '@fixtures';

test.describe('Setup Dept. Course Offering', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Setup Dept. Course Offering page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@setup-dept-course-offering'] },
    async ({ page, setupDeptCourseOfferingPage }) => {
      await setupDeptCourseOfferingPage.goto();

      await expect(page).toHaveURL(/\/settings\/secretaryoptions$/);
      await expect(setupDeptCourseOfferingPage.mainContainer).toBeVisible();
      await expect(setupDeptCourseOfferingPage.semesterSelect).toBeVisible();
    },
  );

  test(
    'selects semester for department course offering setup without writing to live database',
    { tag: ['@regression', '@advising', '@setup-dept-course-offering'] },
    async ({ page, setupDeptCourseOfferingPage }) => {
      await setupDeptCourseOfferingPage.goto();
      const semester = await setupDeptCourseOfferingPage.selectSemesterForOffering();

      await expect(page).toHaveURL(/\/settings\/secretaryoptions$/);
      await expect(setupDeptCourseOfferingPage.semesterSelect).toHaveValue(semester);
      await expect(setupDeptCourseOfferingPage.editButton).toBeVisible();
      await expect(setupDeptCourseOfferingPage.editButton).toBeEnabled();
    },
  );
});
