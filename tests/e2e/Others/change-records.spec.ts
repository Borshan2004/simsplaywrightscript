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

  // Blocked on missing id / data-testid attributes on Add New Record button, table search, and View links (see specs/12-others-menu.md).
  test.fixme(
    'adds and views change records',
    { tag: ['@regression', '@others', '@change-records'] },
    async ({ page, changeRecordsPage }) => {
      await changeRecordsPage.goto();
      await expect(page).toHaveURL(/\/control\/changeRecords$/);
      await expect(changeRecordsPage.tableWrapper).toBeVisible();
    },
  );
});
