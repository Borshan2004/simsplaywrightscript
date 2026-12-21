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

  test(
    'generates Currently Registered Students with selected filters',
    { tag: ['@regression', '@reports', '@currently-registered-students'] },
    async ({ page, currentlyRegisteredStudentsReportPage }) => {
      await currentlyRegisteredStudentsReportPage.goto();
      const status = await currentlyRegisteredStudentsReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getCurrentlyRegisteredStudents\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
