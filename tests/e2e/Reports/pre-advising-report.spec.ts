import { expect, test } from '@fixtures';

test.describe('Pre-advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pre-advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@pre-advising-report'] },
    async ({ page, preAdvisingReportPage }) => {
      await preAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/preadvising$/);
      await expect(preAdvisingReportPage.mainContainer).toBeVisible();
      await expect(preAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(preAdvisingReportPage.semesterSelect).toBeVisible();
      await expect(preAdvisingReportPage.departmentSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Pre-advising Report with selected filters',
    { tag: ['@regression', '@reports', '@pre-advising-report'] },
    async ({ page, preAdvisingReportPage }) => {
      await preAdvisingReportPage.goto();
      await expect(page).toHaveURL(/report\/preadvising$/);
      await expect(preAdvisingReportPage.mainContainer).toBeVisible();
    },
  );
});
