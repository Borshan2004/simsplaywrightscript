import { expect, test } from '@fixtures';

test.describe('Pre-advising', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pre-advising page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@pre-advising'] },
    async ({ page, preAdvisingPage }) => {
      await preAdvisingPage.goto();

      await expect(page).toHaveURL(/\/common\/preadvising$/);
      await expect(preAdvisingPage.mainContainer).toBeVisible();
      await expect(preAdvisingPage.coursesInput).toBeVisible();
    },
  );

  test(
    'fills pre-advising course selection without writing to live database',
    { tag: ['@regression', '@semester', '@pre-advising'] },
    async ({ page, preAdvisingPage }) => {
      await preAdvisingPage.goto();
      await preAdvisingPage.fillCoursesDraft('CSE115,MAT116');

      await expect(page).toHaveURL(/\/common\/preadvising$/);
      await expect(preAdvisingPage.coursesInput).toHaveValue('CSE115,MAT116');
      await expect(preAdvisingPage.editButton).toBeVisible();
      await expect(preAdvisingPage.editButton).toBeEnabled();
    },
  );
});
