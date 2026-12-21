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

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Semester Drop Report with selected filters',
    { tag: ['@regression', '@reports', '@semester-drop-report'] },
    async ({ page, semesterDropReportPage }) => {
      await semesterDropReportPage.goto();
      await expect(page).toHaveURL(/report\/semesterDropReport$/);
      await expect(semesterDropReportPage.mainContainer).toBeVisible();
    },
  );
});
