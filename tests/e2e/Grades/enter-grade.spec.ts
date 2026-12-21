import { expect, test } from '@fixtures';

test.describe('Enter New Grade', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'redirects Enter New Grade route to superpassword verification with cached authenticated session',
    { tag: ['@smoke', '@grades', '@enter-grade'] },
    async ({ page, enterGradePage }) => {
      await enterGradePage.goto();

      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(enterGradePage.mainContainer).toBeVisible();
      await expect(enterGradePage.superPasswordInput).toBeVisible();
    },
  );

  // Blocked on superpassword credential gate and missing id / data-testid on Verify submit button (see specs/12-grades-menu.md).
  test.fixme(
    'unlocks superpassword gate and enters new grade',
    { tag: ['@regression', '@grades', '@enter-grade'] },
    async ({ page, enterGradePage }) => {
      await enterGradePage.goto();
      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(enterGradePage.mainContainer).toBeVisible();
    },
  );
});
