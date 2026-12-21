import { expect, test } from '@fixtures';

test.describe('Drop report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Drop report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@drop-report'] },
    async ({ page, dropReportPage }) => {
      await dropReportPage.goto();

      await expect(page).toHaveURL(/report\/dropreport$/);
      await expect(dropReportPage.mainContainer).toBeVisible();
      await expect(dropReportPage.frmConfigForm).toBeVisible();
      await expect(dropReportPage.programSelect).toBeVisible();
      await expect(dropReportPage.semesterSelect).toBeVisible();
      await expect(dropReportPage.startdateInput).toBeVisible();
      await expect(dropReportPage.enddateInput).toBeVisible();
    },
  );

  test(
    'generates Drop report with selected filters',
    { tag: ['@regression', '@reports', '@drop-report'] },
    async ({ page, dropReportPage }) => {
      await dropReportPage.goto();
      const status = await dropReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getdropreport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
