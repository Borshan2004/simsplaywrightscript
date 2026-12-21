import { expect, test } from '@fixtures';

test.describe('Transcript Edit', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'redirects Transcript Edit route to superpassword verification with cached authenticated session',
    { tag: ['@smoke', '@grades', '@transcript-edit'] },
    async ({ page, transcriptEditPage }) => {
      await transcriptEditPage.goto();

      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(transcriptEditPage.mainContainer).toBeVisible();
      await expect(transcriptEditPage.superPasswordInput).toBeVisible();
    },
  );

  // Blocked on superpassword credential gate and missing id / data-testid on Verify submit button (see specs/12-grades-menu.md).
  test.fixme(
    'unlocks superpassword gate and edits student transcript',
    { tag: ['@regression', '@grades', '@transcript-edit'] },
    async ({ page, transcriptEditPage }) => {
      await transcriptEditPage.goto();
      await expect(page).toHaveURL(/\/common\/superpassword$/);
      await expect(transcriptEditPage.mainContainer).toBeVisible();
    },
  );
});
