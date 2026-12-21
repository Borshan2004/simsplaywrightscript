import { expect, test } from '@fixtures';

test.describe('Semester Drop Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Semester Drop Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@semester-drop-report'] },
    async ({ page, semesterDropReportPage }) => {
      await semesterDropReportPage.goto();

      await expect(page).toHaveURL(/report\/semesterDropReport$/);
      await expect(semesterDropReportPage.mainContainer).toBeVisible();
      await expect(semesterDropReportPage.frmConfigForm).toBeVisible();
      await expect(semesterDropReportPage.studentNumberInput).toBeVisible();
    },
  );

  test(
    'generates Semester Drop Report with selected filters',
    { tag: ['@regression', '@reports', '@semester-drop-report'] },
    async ({ page, semesterDropReportPage }) => {
      await semesterDropReportPage.goto();
      const status = await semesterDropReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/semesterDropReport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
