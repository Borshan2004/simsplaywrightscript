import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Current Students Directory', () => {
  test(
    'loads students directory with cached authenticated session',
    { tag: ['@smoke', '@students'] },
    async ({ page, studentsPage }) => {
      await studentsPage.goto();

      await expect(page).toHaveURL(/\/students$/);
      await expect(studentsPage.studentNumberInput).toBeVisible();
      await expect(studentsPage.openDetailedSearchButton).toBeVisible();
      await expect(studentsPage.searchButton).toBeVisible();
      await expect(studentsPage.resultsContainer).toBeVisible();
    },
  );

  test(
    'toggles detailed search filters open and closed',
    { tag: ['@regression', '@students'] },
    async ({ studentsPage }) => {
      await studentsPage.goto();

      await expect(studentsPage.currentStatusSelect).toBeHidden();

      await studentsPage.openDetailedSearch();

      await expect(studentsPage.closeDetailedSearchButton).toBeVisible();
      await expect(studentsPage.currentStatusSelect).toBeVisible();
      await expect(studentsPage.departmentSelect).toBeVisible();
      await expect(studentsPage.entryTermSelect).toBeVisible();
      await expect(studentsPage.degreeEnrolledSelect).toBeVisible();
      await expect(studentsPage.studentNameInput).toBeVisible();
      await expect(studentsPage.totalCreditPassedInput).toBeVisible();
      await expect(studentsPage.currentCgpaMinInput).toBeVisible();
      await expect(studentsPage.currentCgpaMaxInput).toBeVisible();
      await expect(studentsPage.maxCgpaInput).toBeVisible();

      await studentsPage.closeDetailedSearch();

      await expect(studentsPage.currentStatusSelect).toBeHidden();
      await expect(studentsPage.openDetailedSearchButton).toBeVisible();
    },
  );

  test(
    'submits student search and sort criteria',
    { tag: ['@regression', '@students'] },
    async ({ studentsPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await studentsPage.goto();
      await studentsPage.openDetailedSearch();
      await studentsPage.setSort('studentNumber', 'DESC');
      await studentsPage.searchByStudentId(sampleStudentId);

      await expect(studentsPage.studentNumberInput).toHaveValue(sampleStudentId);
      await expect(studentsPage.sortOrderSelect).toHaveValue('DESC');
      await expect(studentsPage.resultsContainer).toBeVisible();
    },
  );
});
