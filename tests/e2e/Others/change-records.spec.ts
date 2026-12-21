import { expect, test } from '@fixtures';

test.describe('Change Records', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Change Records page with cached authenticated session',
    { tag: ['@smoke', '@others', '@change-records'] },
    async ({ page, changeRecordsPage }) => {
      await changeRecordsPage.goto();

      await expect(page).toHaveURL(/\/control\/changeRecords$/);
      await expect(changeRecordsPage.tableWrapper).toBeVisible();
      await expect(changeRecordsPage.recordsTable).toBeVisible();
    },
  );

  test(
    'filters change records table without mutating data',
    { tag: ['@regression', '@others', '@change-records'] },
    async ({ page, changeRecordsPage }) => {
      await changeRecordsPage.goto();
      await changeRecordsPage.filterRecords('25', 'Student');

      await expect(page).toHaveURL(/\/control\/changeRecords$/);
      await expect(changeRecordsPage.lengthSelect).toHaveValue('25');
      await expect(changeRecordsPage.searchInput).toHaveValue('Student');
      await expect(changeRecordsPage.recordsTable).toBeVisible();
    },
  );
});
