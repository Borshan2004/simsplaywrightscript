import { expect, test } from '@fixtures';

test.describe('Transcript Envelope', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Transcript Envelope page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@transcript-envelope'] },
    async ({ page, transcriptEnvelopePage }) => {
      await transcriptEnvelopePage.goto();

      await expect(page).toHaveURL(/\/transcript\/printenvelope$/);
      await expect(transcriptEnvelopePage.mainContainer).toBeVisible();
    },
  );

  test(
    'selects transcript envelope rows and prints',
    { tag: ['@regression', '@transcripts', '@transcript-envelope'] },
    async ({ page, transcriptEnvelopePage }) => {
      await transcriptEnvelopePage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        transcriptEnvelopePage.selectFirstEnvelopeAndSubmit('1'),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/transcript\/printtranscriptenvelope/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
