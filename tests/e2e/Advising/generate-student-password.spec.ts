import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Generate Student Password', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Generate Student Password page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@generate-student-password'] },
    async ({ page, generateStudentPasswordPage }) => {
      await generateStudentPasswordPage.goto();

      await expect(page).toHaveURL(/\/control\/genpasswd$/);
      await expect(generateStudentPasswordPage.configForm).toBeVisible();
      await expect(generateStudentPasswordPage.userTypeSelect).toBeVisible();
      await expect(generateStudentPasswordPage.startIdInput).toBeVisible();
      await expect(generateStudentPasswordPage.endIdInput).toBeVisible();
    },
  );

  test(
    'fills batch range for student password generation without mutating live credentials',
    { tag: ['@regression', '@advising', '@generate-student-password'] },
    async ({ page, generateStudentPasswordPage }) => {
      const startId = faker.string.numeric(7);
      const endId = faker.string.numeric(7);

      await generateStudentPasswordPage.goto();
      const { userType, batch, program } = await generateStudentPasswordPage.fillPasswordBatchRange(
        startId,
        endId,
      );

      await expect(page).toHaveURL(/\/control\/genpasswd$/);
      await expect(generateStudentPasswordPage.userTypeSelect).toHaveValue(userType);
      await expect(generateStudentPasswordPage.batchSelect).toHaveValue(batch);
      await expect(generateStudentPasswordPage.programSelect).toHaveValue(program);
      await expect(generateStudentPasswordPage.startIdInput).toHaveValue(startId);
      await expect(generateStudentPasswordPage.endIdInput).toHaveValue(endId);
      await expect(generateStudentPasswordPage.generateButton).toBeVisible();
      await expect(generateStudentPasswordPage.generateButton).toBeEnabled();
    },
  );
});
