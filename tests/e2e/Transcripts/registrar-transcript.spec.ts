import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Registrar Transcript', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Registrar Transcript page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@registrar-transcript'] },
    async ({ page, registrarTranscriptPage }) => {
      await registrarTranscriptPage.goto();

      await expect(page).toHaveURL(/\/transcript\/registrar$/);
      await expect(registrarTranscriptPage.mainContainer).toBeVisible();
      await expect(registrarTranscriptPage.studentIdInput).toBeVisible();
    },
  );

  test(
    'submits student ID to view Registrar Transcript',
    { tag: ['@regression', '@transcripts', '@registrar-transcript'] },
    async ({ page, registrarTranscriptPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await registrarTranscriptPage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        registrarTranscriptPage.submitStudentTranscript(sampleStudentId),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/transcript\/getRegistrar/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
