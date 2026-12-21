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

  test(
    'selects pending registration filters and toggles selection checkboxes without submitting',
    { tag: ['@regression', '@semester', '@pending-registration'] },
    async ({ page, pendingRegistrationPage }) => {
      await pendingRegistrationPage.goto();
      const { semester, batch, program } =
        await pendingRegistrationPage.selectRegistrationFilters();

      await expect(page).toHaveURL(/\/common\/registration$/);
      await expect(pendingRegistrationPage.semesterSelect).toHaveValue(semester);
      await expect(pendingRegistrationPage.batchSelect).toHaveValue(batch);
      await expect(pendingRegistrationPage.programSelect).toHaveValue(program);
      await expect(pendingRegistrationPage.selectAllCheckbox).toBeChecked();
      await expect(pendingRegistrationPage.selectAllLateCheckbox).toBeChecked();
      await expect(pendingRegistrationPage.viewFilesButton).toBeVisible();
    },
  );
});
