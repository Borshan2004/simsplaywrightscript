import { expect, test } from '@fixtures';

test.describe('Pending Registration Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pending Registration Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@pending-registration-report'] },
    async ({ page, pendingRegistrationReportPage }) => {
      await pendingRegistrationReportPage.goto();

      await expect(page).toHaveURL(/report\/pendingregistration$/);
      await expect(pendingRegistrationReportPage.mainContainer).toBeVisible();
      await expect(pendingRegistrationReportPage.frmConfigForm).toBeVisible();
      await expect(pendingRegistrationReportPage.semesterSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Pending Registration Report with selected filters',
    { tag: ['@regression', '@reports', '@pending-registration-report'] },
    async ({ page, pendingRegistrationReportPage }) => {
      await pendingRegistrationReportPage.goto();
      await expect(page).toHaveURL(/report\/pendingregistration$/);
      await expect(pendingRegistrationReportPage.mainContainer).toBeVisible();
    },
  );
});
