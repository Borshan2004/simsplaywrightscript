import { expect, test } from '@fixtures';

test.describe('Convocation Image Upload', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Convocation Image Upload page with cached authenticated session',
    { tag: ['@smoke', '@students', '@convocation-image-upload'] },
    async ({ page, convocationImageUploadPage }) => {
      await convocationImageUploadPage.goto();

      await expect(page).toHaveURL(/\/students\/convocationImage$/);
      await expect(convocationImageUploadPage.searchForm).toBeVisible();
      await expect(convocationImageUploadPage.studentIdInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on Search submit button and results table (see specs/14-students-remaining-menu.md).
  test.fixme(
    'searches student for convocation image upload',
    { tag: ['@regression', '@students', '@convocation-image-upload'] },
    async ({ page, convocationImageUploadPage }) => {
      await convocationImageUploadPage.goto();
      await expect(page).toHaveURL(/\/students\/convocationImage$/);
      await expect(convocationImageUploadPage.studentIdInput).toBeVisible();
    },
  );
});
