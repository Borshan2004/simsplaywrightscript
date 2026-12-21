import { expect, test } from '@fixtures';

test.describe('Grade Sheets', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'redirects Grade Sheets route to superpassword verification with cached authenticated session',
    { tag: ['@smoke', '@grades', '@grade-sheets'] },
    async ({ page, gradeSheetsPage }) => {
      await gradeSheetsPage.goto();

      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(gradeSheetsPage.mainContainer).toBeVisible();
      await expect(gradeSheetsPage.superPasswordInput).toBeVisible();
    },
  );

  // Blocked on superpassword credential gate and missing id / data-testid on Verify submit button (see specs/12-grades-menu.md).
  test.fixme(
    'unlocks superpassword gate and views grade sheets',
    { tag: ['@regression', '@grades', '@grade-sheets'] },
    async ({ page, gradeSheetsPage }) => {
      await gradeSheetsPage.goto();
      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(gradeSheetsPage.mainContainer).toBeVisible();
    },
  );
});
