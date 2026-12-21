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

  // Blocked on missing id / data-testid attributes on grid checkboxes, pagination, and operator selects (see specs/12-others-menu.md).
  test.fixme(
    'filters faculty list by faculty code',
    { tag: ['@regression', '@others', '@faculty-list'] },
    async ({ page, facultyListPage }) => {
      await facultyListPage.goto();
      await expect(page).toHaveURL(/\/faculties\/?$/);
      await expect(facultyListPage.resultsContainer).toBeVisible();
    },
  );
});
