import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Probation Management', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Probation Management page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@probation-management'] },
    async ({ page, probationManagementPage }) => {
      await probationManagementPage.goto();

      await expect(page).toHaveURL(/\/probation\/index$/);
      await expect(probationManagementPage.probationForm).toBeVisible();
      await expect(probationManagementPage.allowedStudentInput).toBeVisible();
    },
  );

  test(
    'searches student probation records',
    { tag: ['@regression', '@advising', '@probation-management'] },
    async ({ page, probationManagementPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await probationManagementPage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/probation/viewprobation') && res.request().method() === 'POST',
          { timeout: 60_000 },
        ),
        probationManagementPage.searchProbation(sampleStudentId),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
