import { expect, test } from '@fixtures';

test.describe('Financial Aid Transcript', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Financial Aid Transcript page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@financial-aid-transcript'] },
    async ({ page, financialAidTranscriptPage }) => {
      await financialAidTranscriptPage.goto();

      await expect(page).toHaveURL(/\/transcript\/detailtranscript$/);
      await expect(financialAidTranscriptPage.mainContainer).toBeVisible();
      await expect(financialAidTranscriptPage.studentIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'submits student ID to view Financial Aid Transcript',
    { tag: ['@regression', '@transcripts', '@financial-aid-transcript'] },
    async ({ page, financialAidTranscriptPage }) => {
      await financialAidTranscriptPage.goto();
      await expect(page).toHaveURL(/\/transcript\/detailtranscript$/);
      await expect(financialAidTranscriptPage.mainContainer).toBeVisible();
    },
  );
});
