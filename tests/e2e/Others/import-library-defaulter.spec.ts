import { expect, test } from '@fixtures';

test.describe('Import Library Defaulter', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import Library Defaulter page with cached authenticated session',
    { tag: ['@smoke', '@others', '@import-library-defaulter'] },
    async ({ page, importLibraryDefaulterPage }) => {
      await importLibraryDefaulterPage.goto();

      await expect(page).toHaveURL(/\/control\/librarydefaulter$/);
      await expect(importLibraryDefaulterPage.importForm).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on csvfile, clearall, and submit controls (see specs/12-others-menu.md).
  test.fixme(
    'uploads library defaulter CSV file',
    { tag: ['@regression', '@others', '@import-library-defaulter'] },
    async ({ page, importLibraryDefaulterPage }) => {
      await importLibraryDefaulterPage.goto();
      await expect(page).toHaveURL(/\/control\/librarydefaulter$/);
      await expect(importLibraryDefaulterPage.importForm).toBeVisible();
    },
  );
});
