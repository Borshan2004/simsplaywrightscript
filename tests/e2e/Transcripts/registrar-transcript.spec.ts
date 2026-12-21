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

  // Blocked on missing id / data-testid attribute on Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'submits student ID to view Registrar Transcript',
    { tag: ['@regression', '@transcripts', '@registrar-transcript'] },
    async ({ page, registrarTranscriptPage }) => {
      await registrarTranscriptPage.goto();
      await expect(page).toHaveURL(/\/transcript\/registrar$/);
      await expect(registrarTranscriptPage.mainContainer).toBeVisible();
    },
  );
});
