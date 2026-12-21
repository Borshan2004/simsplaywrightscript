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

  // Blocked on missing id / data-testid attributes on printopt checkboxes, copies inputs, and Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'selects transcript envelope rows and prints',
    { tag: ['@regression', '@transcripts', '@transcript-envelope'] },
    async ({ page, transcriptEnvelopePage }) => {
      await transcriptEnvelopePage.goto();
      await expect(page).toHaveURL(/\/transcript\/printenvelope$/);
      await expect(transcriptEnvelopePage.mainContainer).toBeVisible();
    },
  );
});
