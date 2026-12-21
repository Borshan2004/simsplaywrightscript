import { expect, test } from '@fixtures';

test.describe('Probation Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Probation Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@probation-report'] },
    async ({ page, probationReportPage }) => {
      await probationReportPage.goto();

      await expect(page).toHaveURL(/report\/probation$/);
      await expect(probationReportPage.mainContainer).toBeVisible();
      await expect(probationReportPage.frmConfigForm).toBeVisible();
      await expect(probationReportPage.semesterCodeToSelect).toBeVisible();
      await expect(probationReportPage.semesterCodeFromSelect).toBeVisible();
      await expect(probationReportPage.programSelect).toBeVisible();
      await expect(probationReportPage.typeSelect).toBeVisible();
      await expect(probationReportPage.probationSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Probation Report with selected filters',
    { tag: ['@regression', '@reports', '@probation-report'] },
    async ({ page, probationReportPage }) => {
      await probationReportPage.goto();
      await expect(page).toHaveURL(/report\/probation$/);
      await expect(probationReportPage.mainContainer).toBeVisible();
    },
  );
});
