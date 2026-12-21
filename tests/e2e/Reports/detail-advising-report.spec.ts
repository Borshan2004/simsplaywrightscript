import { expect, test } from '@fixtures';

test.describe('Detail Advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Detail Advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@detail-advising-report'] },
    async ({ page, detailAdvisingReportPage }) => {
      await detailAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/advisingreport$/);
      await expect(detailAdvisingReportPage.mainContainer).toBeVisible();
      await expect(detailAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(detailAdvisingReportPage.batchSelect).toBeVisible();
      await expect(detailAdvisingReportPage.departmentSelect).toBeVisible();
      await expect(detailAdvisingReportPage.semesterSelect).toBeVisible();
      await expect(detailAdvisingReportPage.startdateInput).toBeVisible();
      await expect(detailAdvisingReportPage.enddateInput).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Detail Advising Report with selected filters',
    { tag: ['@regression', '@reports', '@detail-advising-report'] },
    async ({ page, detailAdvisingReportPage }) => {
      await detailAdvisingReportPage.goto();
      await expect(page).toHaveURL(/report\/advisingreport$/);
      await expect(detailAdvisingReportPage.mainContainer).toBeVisible();
    },
  );
});
