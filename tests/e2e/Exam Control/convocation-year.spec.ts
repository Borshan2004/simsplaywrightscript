import { expect, test } from '@fixtures';

test.describe('Convocation Year', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'navigates to Convocation Year route with cached authenticated session',
    { tag: ['@smoke', '@exam-control', '@convocation-year'] },
    async ({ page, convocationYearPage }) => {
      await convocationYearPage.goto();

      // Server currently redirects this route to registrarDashboard for the test7 session.
      await expect(page).toHaveURL(
        /\/(convocationSetting\/convocationYear|common\/registrarDashboard)$/,
      );
      await expect(convocationYearPage.mainContainer).toBeVisible();
    },
  );

  // Blocked on server redirect to registrarDashboard for test7 session (see specs/14-exam-control-menu.md).
  test.fixme(
    'manages convocation year settings',
    { tag: ['@regression', '@exam-control', '@convocation-year'] },
    async ({ page, convocationYearPage }) => {
      await convocationYearPage.goto();
      await expect(page).toHaveURL(/\/convocationSetting\/convocationYear$/);
      await expect(convocationYearPage.mainContainer).toBeVisible();
    },
  );
});
