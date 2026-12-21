import { faker } from '@faker-js/faker';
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

  test(
    'submits student ID to view Official Transcript',
    { tag: ['@regression', '@transcripts', '@official-transcript'] },
    async ({ page, officialTranscriptPage }) => {
      const sampleStudentId = String(faker.number.int({ min: 1000000, max: 9999999 }));

      await officialTranscriptPage.goto();

      const [transcriptResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/transcript/getmaintranscript') &&
            res.request().method() === 'POST',
          { timeout: 60_000 },
        ),
        officialTranscriptPage.submitStudentTranscript(sampleStudentId),
      ]);

      expect(transcriptResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
