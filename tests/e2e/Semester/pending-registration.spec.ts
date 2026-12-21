import { expect, test } from '@fixtures';

test.describe('Pending Registration', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Pending Registration page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@pending-registration'] },
    async ({ page, pendingRegistrationPage }) => {
      await pendingRegistrationPage.goto();

      await expect(page).toHaveURL(/\/common\/registration$/);
      await expect(pendingRegistrationPage.registerForm).toBeVisible();
      await expect(pendingRegistrationPage.semesterSelect).toBeVisible();
      await expect(pendingRegistrationPage.batchSelect).toBeVisible();
      await expect(pendingRegistrationPage.programSelect).toBeVisible();
      await expect(pendingRegistrationPage.selectAllCheckbox).toBeVisible();
      await expect(pendingRegistrationPage.selectAllLateCheckbox).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on submit button (see specs/09-semester-menu.md).
  test.fixme(
    'submits pending student registrations',
    { tag: ['@regression', '@semester', '@pending-registration'] },
    async ({ page, pendingRegistrationPage }) => {
      await pendingRegistrationPage.goto();
      await expect(page).toHaveURL(/\/common\/registration$/);
      await expect(pendingRegistrationPage.registerForm).toBeVisible();
    },
  );
});
