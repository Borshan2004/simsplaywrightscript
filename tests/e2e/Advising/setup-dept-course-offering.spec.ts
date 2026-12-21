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

  // Blocked on missing id / data-testid attribute on submit button (see specs/08-advising-menu.md).
  test.fixme(
    'saves department course offering setup',
    { tag: ['@regression', '@advising', '@setup-dept-course-offering'] },
    async ({ page, setupDeptCourseOfferingPage }) => {
      await setupDeptCourseOfferingPage.goto();
      await expect(page).toHaveURL(/\/settings\/secretaryoptions$/);
      await expect(setupDeptCourseOfferingPage.semesterSelect).toBeVisible();
    },
  );
});
