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

  test(
    'generates Advising Status with selected filters',
    { tag: ['@regression', '@reports', '@advising-status'] },
    async ({ page, advisingStatusReportPage }) => {
      await advisingStatusReportPage.goto();
      const status = await advisingStatusReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/advstatus\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
