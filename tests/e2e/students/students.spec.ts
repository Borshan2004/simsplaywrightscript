import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';
import { StudentRowAction } from '@pages/StudentsPage';

interface RowActionCase {
  action: StudentRowAction;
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
    action: 'editBasic',
    label: 'Edit Basic',
    urlPattern: /\/students\/insertionupdate_edit_basic\/\d+\/\d+/,
  },
  {
    action: 'editContact',
    label: 'Edit Contact',
    urlPattern: /\/students\/insertionupdate_edit_contact\/\d+\/\d+/,
  },
  {
    action: 'editWaiver',
    label: 'Edit Waiver',
    urlPattern: /\/students\/insertionupdate_edit_waiver\/\d+\/\d+/,
  },
  {
    action: 'editStatus',
    label: 'Edit Status',
    urlPattern: /\/students\/insertionupdate_edit_status\/\d+\/\d+/,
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

test.describe('Current Students Directory', () => {
  test.slow();

  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads students directory with cached authenticated session',
    { tag: ['@smoke', '@students'] },
    async ({ page, studentsPage }) => {
      await studentsPage.goto();

      await expect(page).toHaveURL(/\/students$/);
      await expect(studentsPage.studentNumberInput).toBeVisible();
      await expect(studentsPage.openDetailedSearchButton).toBeVisible();
      await expect(studentsPage.searchButton).toBeVisible();
      await expect(studentsPage.addStudentButton).toBeVisible();
      await expect(studentsPage.resultsContainer).toBeVisible();
      await studentsPage.waitForResults();
      await expect(studentsPage.firstResultRow).toBeVisible();
      await expect(studentsPage.firstRowDeleteIcon).toBeVisible();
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

  test(
    'navigates to Add Student form from directory',
    { tag: ['@regression', '@students'] },
    async ({ page, studentsPage }) => {
      await studentsPage.goto();
      await studentsPage.clickAddStudent();

      await expect(page).toHaveURL(/\/students\/insert_new_student$/);
    },
  );

  for (const { action, label, urlPattern } of ROW_ACTION_CASES) {
    test(
      `row action "${label}" navigates to expected student screen`,
      { tag: ['@regression', '@students'] },
      async ({ page, studentsPage }) => {
        await studentsPage.goto();
        await studentsPage.waitForResults();
        await expect(studentsPage.getFirstRowAction(action)).toBeVisible();

        await studentsPage.triggerFirstRowAction(action);

        await expect(page).toHaveURL(urlPattern);
      },
    );
  }
});
