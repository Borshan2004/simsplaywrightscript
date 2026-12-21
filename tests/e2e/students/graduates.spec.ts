import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';
import { GraduateRowAction } from '@pages/GraduatesPage';

interface RowActionCase {
  action: GraduateRowAction;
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
    urlPattern: /\/graduates\/insertionupdate\/\d+\/\d+/,
  },
  {
    action: 'editGraduateBasic',
    label: 'Edit Graduate Basic',
    urlPattern: /\/students\/editGraduateBasic\/\d+/,
  },
];

test.describe('Graduates Directory', () => {
  test.slow();

  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads graduates directory with cached authenticated session',
    { tag: ['@smoke', '@students', '@graduates'] },
    async ({ page, graduatesPage }) => {
      await graduatesPage.goto();

      await expect(page).toHaveURL(/\/graduates$/);
      await expect(graduatesPage.studentNumberInput).toBeVisible();
      await expect(graduatesPage.openDetailedSearchButton).toBeVisible();
      await expect(graduatesPage.searchButton).toBeVisible();
      await expect(graduatesPage.resultsContainer).toBeVisible();
      await graduatesPage.waitForResults();
      await expect(graduatesPage.firstResultRow).toBeVisible();
      await expect(graduatesPage.firstRowDeleteLink).toBeVisible();
    },
  );

  test(
    'toggles detailed search filters open and closed',
    { tag: ['@regression', '@students', '@graduates'] },
    async ({ graduatesPage }) => {
      await graduatesPage.goto();

      await expect(graduatesPage.departmentSelect).toBeHidden();

      await graduatesPage.openDetailedSearch();

      await expect(graduatesPage.closeDetailedSearchButton).toBeVisible();
      await expect(graduatesPage.departmentSelect).toBeVisible();
      await expect(graduatesPage.entryTermSelect).toBeVisible();
      await expect(graduatesPage.degreeEnrolledSelect).toBeVisible();
      await expect(graduatesPage.studentNameInput).toBeVisible();

      await graduatesPage.closeDetailedSearch();

      await expect(graduatesPage.departmentSelect).toBeHidden();
      await expect(graduatesPage.openDetailedSearchButton).toBeVisible();
    },
  );

  test(
    'submits graduate search and sort criteria',
    { tag: ['@regression', '@students', '@graduates'] },
    async ({ graduatesPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await graduatesPage.goto();
      await graduatesPage.openDetailedSearch();
      await graduatesPage.setSort('studentNumber', 'DESC');
      await graduatesPage.searchByStudentId(sampleStudentId);

      await expect(graduatesPage.studentNumberInput).toHaveValue(sampleStudentId);
      await expect(graduatesPage.sortOrderSelect).toHaveValue('DESC');
      await expect(graduatesPage.resultsContainer).toBeVisible();
    },
  );

  for (const { action, label, urlPattern } of ROW_ACTION_CASES) {
    test(
      `row action "${label}" navigates to expected graduate screen`,
      { tag: ['@regression', '@students', '@graduates'] },
      async ({ page, graduatesPage }) => {
        await graduatesPage.goto();
        await graduatesPage.waitForResults();
        await expect(graduatesPage.getFirstRowAction(action)).toBeVisible();

        await graduatesPage.triggerFirstRowAction(action);

        await expect(page).toHaveURL(urlPattern);
      },
    );
  }
});
