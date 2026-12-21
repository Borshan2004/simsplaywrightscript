import { faker } from '@faker-js/faker';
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

  test(
    'filters and generates Transcript for Parents',
    { tag: ['@regression', '@transcripts', '@transcript-for-parents'] },
    async ({ page, transcriptForParentsPage }) => {
      const sampleStudentId = String(faker.number.int({ min: 1000000, max: 9999999 }));

      await transcriptForParentsPage.goto();

      const { httpStatus } =
        await transcriptForParentsPage.submitFilteredTranscript(sampleStudentId);

      expect(httpStatus).toBeLessThan(400);
      await expect(page).toHaveURL(/\/transcript\/parenttranscript$/);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
