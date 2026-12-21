import { expect, test } from '@fixtures';

test.describe('Transcript for Analysis', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Transcript for Analysis page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@transcript-for-analysis'] },
    async ({ page, transcriptForAnalysisPage }) => {
      await transcriptForAnalysisPage.goto();

      await expect(page).toHaveURL(/\/transcript\/analysistranscript$/);
      await expect(transcriptForAnalysisPage.mainContainer).toBeVisible();
      await expect(transcriptForAnalysisPage.studentIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'submits student ID to view Transcript for Analysis',
    { tag: ['@regression', '@transcripts', '@transcript-for-analysis'] },
    async ({ page, transcriptForAnalysisPage }) => {
      await transcriptForAnalysisPage.goto();
      await expect(page).toHaveURL(/\/transcript\/analysistranscript$/);
      await expect(transcriptForAnalysisPage.mainContainer).toBeVisible();
    },
  );
});
