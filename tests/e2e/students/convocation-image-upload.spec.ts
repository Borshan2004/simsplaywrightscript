import { faker } from '@faker-js/faker';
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

  test(
    'searches student for convocation image upload',
    { tag: ['@regression', '@students', '@convocation-image-upload'] },
    async ({ page, convocationImageUploadPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await convocationImageUploadPage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/students/getConvocationStudent') &&
            res.request().method() === 'POST',
        ),
        convocationImageUploadPage.searchStudent(sampleStudentId),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
