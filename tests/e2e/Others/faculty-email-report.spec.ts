import { expect, test } from '@fixtures';

test.describe('Faculty Email Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Faculty Email Report page with cached authenticated session',
    { tag: ['@smoke', '@others', '@faculty-email-report'] },
    async ({ page, facultyEmailReportPage }) => {
      await facultyEmailReportPage.goto();

      await expect(page).toHaveURL(/\/faculties\/emailRequestReport$/);
      await expect(facultyEmailReportPage.tableWrapper).toBeVisible();
      await expect(facultyEmailReportPage.reportTable).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on dataTable_length select and search input (see specs/12-others-menu.md).
  test.fixme(
    'filters faculty email report table',
    { tag: ['@regression', '@others', '@faculty-email-report'] },
    async ({ page, facultyEmailReportPage }) => {
      await facultyEmailReportPage.goto();
      await expect(page).toHaveURL(/\/faculties\/emailRequestReport$/);
      await expect(facultyEmailReportPage.tableWrapper).toBeVisible();
    },
  );
});
