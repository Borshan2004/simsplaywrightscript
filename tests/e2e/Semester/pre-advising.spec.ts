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

  // Blocked on missing id / data-testid attribute on submit button (see specs/09-semester-menu.md).
  test.fixme(
    'saves pre-advising course selection',
    { tag: ['@regression', '@semester', '@pre-advising'] },
    async ({ page, preAdvisingPage }) => {
      await preAdvisingPage.goto();
      await expect(page).toHaveURL(/\/common\/preadvising$/);
      await expect(preAdvisingPage.coursesInput).toBeVisible();
    },
  );
});
