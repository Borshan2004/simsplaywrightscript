import { expect, test } from '@fixtures';

test.describe('Departments', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Departments page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@departments'] },
    async ({ page, departmentsPage }) => {
      await departmentsPage.goto();

      await expect(page).toHaveURL(/\/department$/);
      await expect(departmentsPage.resultsContainer).toBeVisible();
      await expect(departmentsPage.departmentCodeSelect).toBeVisible();
      await expect(departmentsPage.openDetailedSearchButton).toBeVisible();
      await expect(departmentsPage.searchButton).toBeVisible();
    },
  );
});
