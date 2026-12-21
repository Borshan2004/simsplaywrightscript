import { faker } from '@faker-js/faker';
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

  test(
    'submits student ID to view General Transcript',
    { tag: ['@regression', '@transcripts', '@general-transcript'] },
    async ({ page, generalTranscriptPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await generalTranscriptPage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        generalTranscriptPage.submitStudentTranscript(sampleStudentId),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/transcript\/getgeneral/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
