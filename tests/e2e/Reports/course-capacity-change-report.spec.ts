import { expect, test } from '@fixtures';

test.describe('Course Capacity Change Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Course Capacity Change Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@course-capacity-change-report'] },
    async ({ page, courseCapacityChangeReportPage }) => {
      await courseCapacityChangeReportPage.goto();

      await expect(page).toHaveURL(/report\/coursecapacitychange$/);
      await expect(courseCapacityChangeReportPage.mainContainer).toBeVisible();
      await expect(courseCapacityChangeReportPage.frmConfigForm).toBeVisible();
      await expect(courseCapacityChangeReportPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on 3 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Course Capacity Change Report with selected filters',
    { tag: ['@regression', '@reports', '@course-capacity-change-report'] },
    async ({ page, courseCapacityChangeReportPage }) => {
      await courseCapacityChangeReportPage.goto();
      await expect(page).toHaveURL(/report\/coursecapacitychange$/);
      await expect(courseCapacityChangeReportPage.mainContainer).toBeVisible();
    },
  );
});
