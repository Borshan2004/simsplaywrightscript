import { expect, test } from '@fixtures';

test.describe('Access report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Access report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@access-report'] },
    async ({ page, accessReportPage }) => {
      await accessReportPage.goto();

      await expect(page).toHaveURL(/report\/access$/);
      await expect(accessReportPage.mainContainer).toBeVisible();
      await expect(accessReportPage.frmConfigForm).toBeVisible();
      await expect(accessReportPage.userNameInput).toBeVisible();
      await expect(accessReportPage.ipAddressInput).toBeVisible();
      await expect(accessReportPage.startdateInput).toBeVisible();
      await expect(accessReportPage.enddateInput).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Access report with selected filters',
    { tag: ['@regression', '@reports', '@access-report'] },
    async ({ page, accessReportPage }) => {
      await accessReportPage.goto();
      await expect(page).toHaveURL(/report\/access$/);
      await expect(accessReportPage.mainContainer).toBeVisible();
    },
  );
});
