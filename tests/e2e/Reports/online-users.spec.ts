import { expect, test } from '@fixtures';

test.describe('Online Users', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Online Users page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@online-users'] },
    async ({ page, onlineUsersReportPage }) => {
      await onlineUsersReportPage.goto();

      await expect(page).toHaveURL(/report\/online$/);
      await expect(onlineUsersReportPage.mainContainer).toBeVisible();
    },
  );
});
