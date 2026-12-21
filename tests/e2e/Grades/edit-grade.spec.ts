import { expect, test } from '@fixtures';

test.describe('Edit Grade', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'redirects Edit Grade route to superpassword verification with cached authenticated session',
    { tag: ['@smoke', '@grades', '@edit-grade'] },
    async ({ page, editGradePage }) => {
      await editGradePage.goto();

      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(editGradePage.mainContainer).toBeVisible();
      await expect(editGradePage.superPasswordInput).toBeVisible();
    },
  );

  // Blocked on superpassword credential gate and missing id / data-testid on Verify submit button (see specs/12-grades-menu.md).
  test.fixme(
    'unlocks superpassword gate and edits a student grade',
    { tag: ['@regression', '@grades', '@edit-grade'] },
    async ({ page, editGradePage }) => {
      await editGradePage.goto();
      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(editGradePage.mainContainer).toBeVisible();
    },
  );
});
