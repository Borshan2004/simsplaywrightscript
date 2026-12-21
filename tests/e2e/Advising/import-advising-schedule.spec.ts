import { expect, test } from '@fixtures';

test.describe('Import Advising Schedule', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Import Advising Schedule page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@import-advising-schedule'] },
    async ({ page, importAdvisingSchedulePage }) => {
      await importAdvisingSchedulePage.goto();

      await expect(page).toHaveURL(/\/control\/schedule$/);
      await expect(importAdvisingSchedulePage.importForm).toBeVisible();
      await expect(importAdvisingSchedulePage.contentWrapper).toBeVisible();
    },
  );

  test(
    'prepares Advising Schedule CSV import without writing to live database',
    { tag: ['@regression', '@advising', '@import-advising-schedule'] },
    async ({ page, importAdvisingSchedulePage }) => {
      await importAdvisingSchedulePage.goto();
      const semester =
        await importAdvisingSchedulePage.prepareScheduleImport('advising-schedule.csv');

      await expect(page).toHaveURL(/\/control\/schedule$/);
      await expect(importAdvisingSchedulePage.semesterSelect).toHaveValue(semester);
      await expect(importAdvisingSchedulePage.csvFileInput).toHaveValue(/advising-schedule\.csv$/);
      await expect(importAdvisingSchedulePage.clearAllCheckbox).toBeChecked();
      await expect(importAdvisingSchedulePage.saveButton).toBeVisible();
      await expect(importAdvisingSchedulePage.saveButton).toBeEnabled();
    },
  );
});
