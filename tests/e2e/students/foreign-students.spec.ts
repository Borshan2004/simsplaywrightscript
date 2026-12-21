import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';
import { ForeignStudentRowAction } from '@pages/ForeignStudentsPage';

interface RowActionCase {
  action: ForeignStudentRowAction;
  label: string;
  urlPattern: RegExp;
}

const ROW_ACTION_CASES: RowActionCase[] = [
  {
    action: 'viewBasic',
    label: 'View Basic Information',
    urlPattern: /\/students\/basicview\/\d+/,
  },
  {
    action: 'viewDetail',
    label: 'View Detail Information',
    urlPattern: /\/students\/detailview\/\d+/,
  },
  {
    action: 'editInfo',
    label: 'Edit Info',
    urlPattern: /\/foreignstudents\/edit\/\d+/,
  },
  {
    action: 'hold',
    label: 'Hold',
    urlPattern: /\/students\/onHold\/\d+/,
  },
  {
    action: 'editCreditLimit',
    label: 'Edit Course Credit Limit',
    urlPattern: /\/students\/editCourseLimit\/\d+\/\d+/,
  },
];

test.describe('Foreign Students Directory', () => {
  test.slow();

  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads foreign students directory with cached authenticated session',
    { tag: ['@smoke', '@students', '@foreign-students'] },
    async ({ page, foreignStudentsPage }) => {
      await foreignStudentsPage.goto();

      await expect(page).toHaveURL(/\/foreignstudents$/);
      await expect(foreignStudentsPage.studentNumberInput).toBeVisible();
      await expect(foreignStudentsPage.openDetailedSearchButton).toBeVisible();
      await expect(foreignStudentsPage.searchButton).toBeVisible();
      await expect(foreignStudentsPage.addStudentButton).toBeVisible();
      await expect(foreignStudentsPage.resultsContainer).toBeVisible();
      await foreignStudentsPage.waitForResults();
      await expect(foreignStudentsPage.firstResultRow).toBeVisible();
      await expect(foreignStudentsPage.firstRowDeleteIcon).toBeVisible();
    },
  );

  test(
    'toggles detailed search filters open and closed',
    { tag: ['@regression', '@students', '@foreign-students'] },
    async ({ foreignStudentsPage }) => {
      await foreignStudentsPage.goto();

      await expect(foreignStudentsPage.currentStatusSelect).toBeHidden();

      await foreignStudentsPage.openDetailedSearch();

      await expect(foreignStudentsPage.closeDetailedSearchButton).toBeVisible();
      await expect(foreignStudentsPage.currentStatusSelect).toBeVisible();
      await expect(foreignStudentsPage.departmentSelect).toBeVisible();
      await expect(foreignStudentsPage.entryTermSelect).toBeVisible();
      await expect(foreignStudentsPage.degreeEnrolledSelect).toBeVisible();
      await expect(foreignStudentsPage.studentNameInput).toBeVisible();
      await expect(foreignStudentsPage.totalCreditPassedInput).toBeVisible();
      await expect(foreignStudentsPage.currentCgpaMinInput).toBeVisible();
      await expect(foreignStudentsPage.currentCgpaMaxInput).toBeVisible();
      await expect(foreignStudentsPage.maxCgpaInput).toBeVisible();

      await foreignStudentsPage.closeDetailedSearch();

      await expect(foreignStudentsPage.currentStatusSelect).toBeHidden();
      await expect(foreignStudentsPage.openDetailedSearchButton).toBeVisible();
    },
  );

  test(
    'submits foreign student search and sort criteria',
    { tag: ['@regression', '@students', '@foreign-students'] },
    async ({ foreignStudentsPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await foreignStudentsPage.goto();
      await foreignStudentsPage.openDetailedSearch();
      await foreignStudentsPage.setSort('studentNumber', 'DESC');
      await foreignStudentsPage.searchByStudentId(sampleStudentId);

      await expect(foreignStudentsPage.studentNumberInput).toHaveValue(sampleStudentId);
      await expect(foreignStudentsPage.sortOrderSelect).toHaveValue('DESC');
      await expect(foreignStudentsPage.resultsContainer).toBeVisible();
    },
  );

  test(
    'navigates to Add Student form from foreign students directory',
    { tag: ['@regression', '@students', '@foreign-students'] },
    async ({ page, foreignStudentsPage }) => {
      await foreignStudentsPage.goto();
      await foreignStudentsPage.clickAddStudent();

      await expect(page).toHaveURL(/\/students\/insert_new_student$/);
    },
  );

  for (const { action, label, urlPattern } of ROW_ACTION_CASES) {
    test(
      `row action "${label}" navigates to expected foreign student screen`,
      { tag: ['@regression', '@students', '@foreign-students'] },
      async ({ page, foreignStudentsPage }) => {
        await foreignStudentsPage.goto();
        await foreignStudentsPage.waitForResults();
        await expect(foreignStudentsPage.getFirstRowAction(action)).toBeVisible();

        await foreignStudentsPage.triggerFirstRowAction(action);

        await expect(page).toHaveURL(urlPattern);
      },
    );
  }
});
