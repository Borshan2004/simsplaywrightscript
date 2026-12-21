import { expect, test } from '@fixtures';

test.describe('Export Database', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  // Blocked on server HTTP 500 on /common/dbbackup (see specs/12-others-menu.md).
  test.fixme(
    'loads Export Database page with cached authenticated session',
    { tag: ['@smoke', '@others', '@export-database'] },
    async ({ page, exportDatabasePage }) => {
      await exportDatabasePage.goto();

      await expect(page).toHaveURL(/\/common\/dbbackup$/);
      await expect(exportDatabasePage.navMenu).toBeVisible();
    },
  );

  // Blocked on server HTTP 500 on /common/dbbackup (see specs/12-others-menu.md).
  test.fixme(
    'exports database backup',
    { tag: ['@regression', '@others', '@export-database'] },
    async ({ page, exportDatabasePage }) => {
      await exportDatabasePage.goto();
      await expect(page).toHaveURL(/\/common\/dbbackup$/);
      await expect(exportDatabasePage.navMenu).toBeVisible();
    },
  );
});
