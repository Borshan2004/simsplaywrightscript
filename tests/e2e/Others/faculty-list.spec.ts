import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Faculty List', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Faculty List page with cached authenticated session',
    { tag: ['@smoke', '@others', '@faculty-list'] },
    async ({ page, facultyListPage }) => {
      await facultyListPage.goto();

      await expect(page).toHaveURL(/\/faculties\/?$/);
      await expect(facultyListPage.resultsContainer).toBeVisible();
      await expect(facultyListPage.facultyCodeInput).toBeVisible();
    },
  );

  test(
    'filters faculty list by faculty code',
    { tag: ['@regression', '@others', '@faculty-list'] },
    async ({ facultyListPage }) => {
      const sampleFacultyCode = faker.string.alpha({ length: 3, casing: 'upper' });

      await facultyListPage.goto();
      await facultyListPage.filterByFacultyCode(sampleFacultyCode, 'facultyCode', 'DESC');

      await expect(facultyListPage.closeDetailedSearchButton).toBeVisible();
      await expect(facultyListPage.facultyCodeInput).toHaveValue(sampleFacultyCode);
      await expect(facultyListPage.sortOrderSelect).toHaveValue('DESC');
      await expect(facultyListPage.resultsContainer).toBeVisible();
    },
  );
});
