import { expect, test } from '@fixtures';

test.describe('Official Transcript', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Official Transcript page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@official-transcript'] },
    async ({ page, officialTranscriptPage }) => {
      await officialTranscriptPage.goto();

      await expect(page).toHaveURL(/\/transcript\/official$/);
      await expect(officialTranscriptPage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on studentid input and Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'submits student ID to view Official Transcript',
    { tag: ['@regression', '@transcripts', '@official-transcript'] },
    async ({ page, officialTranscriptPage }) => {
      await officialTranscriptPage.goto();
      await expect(page).toHaveURL(/\/transcript\/official$/);
      await expect(officialTranscriptPage.mainContainer).toBeVisible();
    },
  );
});
