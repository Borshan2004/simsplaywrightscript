import { expect, test } from '@fixtures';

test.describe("Chancellor's List", () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    "loads Chancellor's List page with cached authenticated session",
    { tag: ['@smoke', '@reports', '@chancellors-list'] },
    async ({ page, chancellorsListReportPage }) => {
      await chancellorsListReportPage.goto();

      await expect(page).toHaveURL(/report\/chancellorlist$/);
      await expect(chancellorsListReportPage.mainContainer).toBeVisible();
      await expect(chancellorsListReportPage.frmConfigForm).toBeVisible();
      await expect(chancellorsListReportPage.semesterSelect).toBeVisible();
      await expect(chancellorsListReportPage.programSelect).toBeVisible();
    },
  );

  test(
    "generates Chancellor's List with selected filters",
    { tag: ['@regression', '@reports', '@chancellors-list'] },
    async ({ page, chancellorsListReportPage }) => {
      await chancellorsListReportPage.goto();
      const status = await chancellorsListReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getchancellorlist\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
