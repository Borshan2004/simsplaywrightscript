import { expect, test } from '@fixtures';

test.describe('Department Advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Department Advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@department-advising-report'] },
    async ({ page, departmentAdvisingReportPage }) => {
      await departmentAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/departmentadvising$/);
      await expect(departmentAdvisingReportPage.mainContainer).toBeVisible();
      await expect(departmentAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(departmentAdvisingReportPage.semesterSelect).toBeVisible();
      await expect(departmentAdvisingReportPage.departmentSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Department Advising Report with selected filters',
    { tag: ['@regression', '@reports', '@department-advising-report'] },
    async ({ page, departmentAdvisingReportPage }) => {
      await departmentAdvisingReportPage.goto();
      await expect(page).toHaveURL(/report\/departmentadvising$/);
      await expect(departmentAdvisingReportPage.mainContainer).toBeVisible();
    },
  );
});
