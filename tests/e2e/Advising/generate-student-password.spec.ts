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

  // Blocked on missing id / data-testid attributes on radio options and submit button (see specs/08-advising-menu.md).
  test.fixme(
    'generates student passwords for batch range',
    { tag: ['@regression', '@advising', '@generate-student-password'] },
    async ({ page, generateStudentPasswordPage }) => {
      await generateStudentPasswordPage.goto();
      await expect(page).toHaveURL(/\/control\/genpasswd$/);
      await expect(generateStudentPasswordPage.configForm).toBeVisible();
    },
  );
});
