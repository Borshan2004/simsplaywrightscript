import { expect, test } from '@fixtures';

test.describe('Setup New Curriculum', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Setup New Curriculum page with cached authenticated session',
    { tag: ['@smoke', '@curriculum', '@setup-new-curriculum'] },
    async ({ page, setupNewCurriculumPage }) => {
      await setupNewCurriculumPage.goto();

      await expect(page).toHaveURL(/\/curriculum\/index$/);
      await expect(setupNewCurriculumPage.curriculumForm).toBeVisible();
      await expect(setupNewCurriculumPage.programCodeSelect).toBeVisible();
      await expect(setupNewCurriculumPage.programCodeListSelect).toBeAttached();
      await expect(setupNewCurriculumPage.curriculumNameInput).toBeVisible();
      await expect(setupNewCurriculumPage.semesterInput).toBeVisible();
      await expect(setupNewCurriculumPage.submitButton).toBeVisible();
    },
  );
});
