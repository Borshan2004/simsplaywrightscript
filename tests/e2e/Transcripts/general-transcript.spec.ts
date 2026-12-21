import { expect, test } from '@fixtures';

test.describe('General Transcript', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads General Transcript page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@general-transcript'] },
    async ({ page, generalTranscriptPage }) => {
      await generalTranscriptPage.goto();

      await expect(page).toHaveURL(/\/transcript\/general$/);
      await expect(generalTranscriptPage.mainContainer).toBeVisible();
      await expect(generalTranscriptPage.studentIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'submits student ID to view General Transcript',
    { tag: ['@regression', '@transcripts', '@general-transcript'] },
    async ({ page, generalTranscriptPage }) => {
      await generalTranscriptPage.goto();
      await expect(page).toHaveURL(/\/transcript\/general$/);
      await expect(generalTranscriptPage.mainContainer).toBeVisible();
    },
  );
});
