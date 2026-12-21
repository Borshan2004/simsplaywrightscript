import { expect, test } from '@fixtures';

test.describe('Scholarship Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Scholarship Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@scholarship-report'] },
    async ({ page, scholarshipReportPage }) => {
      await scholarshipReportPage.goto();

      await expect(page).toHaveURL(/report\/scholarship$/);
      await expect(scholarshipReportPage.mainContainer).toBeVisible();
      await expect(scholarshipReportPage.frmConfigForm).toBeVisible();
      await expect(scholarshipReportPage.batchSelect).toBeVisible();
      await expect(scholarshipReportPage.examSelect).toBeVisible();
      await expect(scholarshipReportPage.divisionSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Scholarship Report with selected filters',
    { tag: ['@regression', '@reports', '@scholarship-report'] },
    async ({ page, scholarshipReportPage }) => {
      await scholarshipReportPage.goto();
      await expect(page).toHaveURL(/report\/scholarship$/);
      await expect(scholarshipReportPage.mainContainer).toBeVisible();
    },
  );
});
