import { faker } from '@faker-js/faker';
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

  test(
    'submits student ID to view Unofficial Transcript',
    { tag: ['@regression', '@transcripts', '@unofficial-transcript'] },
    async ({ page, unofficialTranscriptPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await unofficialTranscriptPage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        unofficialTranscriptPage.submitStudentTranscript(sampleStudentId),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/transcript\/getunofficials/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
