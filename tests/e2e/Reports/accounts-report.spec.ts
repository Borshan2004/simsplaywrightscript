import { expect, test } from '@fixtures';

test.describe('Accounts Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Accounts Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@accounts-report'] },
    async ({ page, accountsReportPage }) => {
      await accountsReportPage.goto();

      await expect(page).toHaveURL(/report\/accounts$/);
      await expect(accountsReportPage.mainContainer).toBeVisible();
      await expect(accountsReportPage.frmConfigForm).toBeVisible();
      await expect(accountsReportPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Accounts Report with selected filters',
    { tag: ['@regression', '@reports', '@accounts-report'] },
    async ({ page, accountsReportPage }) => {
      await accountsReportPage.goto();
      await expect(page).toHaveURL(/report\/accounts$/);
      await expect(accountsReportPage.mainContainer).toBeVisible();
    },
  );
});
