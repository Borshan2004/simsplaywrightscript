import { expect, test } from '@fixtures';

test.describe('Unofficial Transcript', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Unofficial Transcript page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@unofficial-transcript'] },
    async ({ page, unofficialTranscriptPage }) => {
      await unofficialTranscriptPage.goto();

      await expect(page).toHaveURL(/\/transcript\/unofficial$/);
      await expect(unofficialTranscriptPage.mainContainer).toBeVisible();
      await expect(unofficialTranscriptPage.studentIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'submits student ID to view Unofficial Transcript',
    { tag: ['@regression', '@transcripts', '@unofficial-transcript'] },
    async ({ page, unofficialTranscriptPage }) => {
      await unofficialTranscriptPage.goto();
      await expect(page).toHaveURL(/\/transcript\/unofficial$/);
      await expect(unofficialTranscriptPage.mainContainer).toBeVisible();
    },
  );
});
