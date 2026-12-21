import { expect, test } from '@fixtures';

test.describe('Currently Registered Students', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Currently Registered Students page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@currently-registered-students'] },
    async ({ page, currentlyRegisteredStudentsReportPage }) => {
      await currentlyRegisteredStudentsReportPage.goto();

      await expect(page).toHaveURL(/report\/currentlyRegisteredStudents$/);
      await expect(currentlyRegisteredStudentsReportPage.mainContainer).toBeVisible();
      await expect(currentlyRegisteredStudentsReportPage.frmConfigForm).toBeVisible();
      await expect(currentlyRegisteredStudentsReportPage.semesterSelect).toBeVisible();
      await expect(currentlyRegisteredStudentsReportPage.departmentSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Currently Registered Students with selected filters',
    { tag: ['@regression', '@reports', '@currently-registered-students'] },
    async ({ page, currentlyRegisteredStudentsReportPage }) => {
      await currentlyRegisteredStudentsReportPage.goto();
      await expect(page).toHaveURL(/report\/currentlyRegisteredStudents$/);
      await expect(currentlyRegisteredStudentsReportPage.mainContainer).toBeVisible();
    },
  );
});
