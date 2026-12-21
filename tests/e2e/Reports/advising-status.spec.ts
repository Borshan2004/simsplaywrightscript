import { expect, test } from '@fixtures';

test.describe('Advising Status', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Status page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@advising-status'] },
    async ({ page, advisingStatusReportPage }) => {
      await advisingStatusReportPage.goto();

      await expect(page).toHaveURL(/report\/advstatus$/);
      await expect(advisingStatusReportPage.mainContainer).toBeVisible();
      await expect(advisingStatusReportPage.frmConfigForm).toBeVisible();
      await expect(advisingStatusReportPage.semesterCodeSelect).toBeVisible();
      await expect(advisingStatusReportPage.dateInput).toBeVisible();
      await expect(advisingStatusReportPage.typeSelect).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Advising Status with selected filters',
    { tag: ['@regression', '@reports', '@advising-status'] },
    async ({ page, advisingStatusReportPage }) => {
      await advisingStatusReportPage.goto();
      await expect(page).toHaveURL(/report\/advstatus$/);
      await expect(advisingStatusReportPage.mainContainer).toBeVisible();
    },
  );
});
