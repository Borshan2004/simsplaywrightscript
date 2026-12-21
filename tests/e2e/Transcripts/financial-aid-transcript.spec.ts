import { faker } from '@faker-js/faker';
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

  test(
    'submits student ID to view Financial Aid Transcript',
    { tag: ['@regression', '@transcripts', '@financial-aid-transcript'] },
    async ({ page, financialAidTranscriptPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await financialAidTranscriptPage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        financialAidTranscriptPage.submitStudentTranscript(sampleStudentId),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/transcript\/transcriptwithdetails/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
