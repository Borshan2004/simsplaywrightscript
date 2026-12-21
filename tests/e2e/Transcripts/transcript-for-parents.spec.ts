import { expect, test } from '@fixtures';

test.describe('Transcript for Parents', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Transcript for Parents page with cached authenticated session',
    { tag: ['@smoke', '@transcripts', '@transcript-for-parents'] },
    async ({ page, transcriptForParentsPage }) => {
      await transcriptForParentsPage.goto();

      await expect(page).toHaveURL(/\/transcript\/parenttranscript$/);
      await expect(transcriptForParentsPage.mainContainer).toBeVisible();
      await expect(transcriptForParentsPage.startIdInput).toBeVisible();
      await expect(transcriptForParentsPage.endIdInput).toBeVisible();
      await expect(transcriptForParentsPage.allCheckbox).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on batch select, status select, and Submit button (see specs/13-transcripts-menu.md).
  test.fixme(
    'filters and generates Transcript for Parents',
    { tag: ['@regression', '@transcripts', '@transcript-for-parents'] },
    async ({ page, transcriptForParentsPage }) => {
      await transcriptForParentsPage.goto();
      await expect(page).toHaveURL(/\/transcript\/parenttranscript$/);
      await expect(transcriptForParentsPage.mainContainer).toBeVisible();
    },
  );
});
