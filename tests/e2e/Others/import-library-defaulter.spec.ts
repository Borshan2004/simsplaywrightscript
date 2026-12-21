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

  test(
    'prepares library defaulter CSV upload without writing to live database',
    { tag: ['@regression', '@others', '@import-library-defaulter'] },
    async ({ page, importLibraryDefaulterPage }) => {
      await importLibraryDefaulterPage.goto();
      await importLibraryDefaulterPage.prepareCsvImport('library-defaulters.csv');

      await expect(page).toHaveURL(/\/control\/librarydefaulter$/);
      await expect(importLibraryDefaulterPage.csvFileInput).toHaveValue(/library-defaulters\.csv$/);
      await expect(importLibraryDefaulterPage.clearAllCheckbox).toBeChecked();
      await expect(importLibraryDefaulterPage.saveButton).toBeVisible();
      await expect(importLibraryDefaulterPage.saveButton).toBeEnabled();
    },
  );
});
