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

  // Blocked on missing id / data-testid attributes on file input and submit button (see specs/08-advising-menu.md).
  test.fixme(
    'imports Advising Schedule CSV/Excel file',
    { tag: ['@regression', '@advising', '@import-advising-schedule'] },
    async ({ page, importAdvisingSchedulePage }) => {
      await importAdvisingSchedulePage.goto();
      await expect(page).toHaveURL(/\/control\/schedule$/);
      await expect(importAdvisingSchedulePage.importForm).toBeVisible();
    },
  );
});
