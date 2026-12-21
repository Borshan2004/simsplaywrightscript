import { expect, test } from '@fixtures';

test.describe('View Existing Curriculum', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads View Existing Curriculum page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@view-existing-curriculum'] },
    async ({ page, viewExistingCurriculumPage }) => {
      await viewExistingCurriculumPage.goto();

      await expect(page).toHaveURL(/\/curriculum\/viewExistingCurriculum$/);
      await expect(viewExistingCurriculumPage.mainContainer).toBeVisible();
      await expect(viewExistingCurriculumPage.studentListTextarea).toBeAttached();
      await expect(viewExistingCurriculumPage.saveButton).toBeAttached();
    },
  );
});
