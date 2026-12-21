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

  test(
    'filters faculty email report table',
    { tag: ['@regression', '@others', '@faculty-email-report'] },
    async ({ page, facultyEmailReportPage }) => {
      await facultyEmailReportPage.goto();
      await facultyEmailReportPage.filterReport('25', 'Lecturer');

      await expect(page).toHaveURL(/\/faculties\/emailRequestReport$/);
      await expect(facultyEmailReportPage.lengthSelect).toHaveValue('25');
      await expect(facultyEmailReportPage.searchInput).toHaveValue('Lecturer');
      await expect(facultyEmailReportPage.reportTable).toBeVisible();
    },
  );
});
