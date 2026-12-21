import { faker } from '@faker-js/faker';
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

  test(
    'submits student ID to view Transcript for Analysis',
    { tag: ['@regression', '@transcripts', '@transcript-for-analysis'] },
    async ({ page, transcriptForAnalysisPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await transcriptForAnalysisPage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        transcriptForAnalysisPage.submitStudentTranscript(sampleStudentId),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/transcript\/gettranscriptforanalysis/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
