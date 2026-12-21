import { expect, test } from '@fixtures';

test.describe('Semester Drop', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Semester Drop page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@semester-drop'] },
    async ({ page, semesterDropPage }) => {
      await semesterDropPage.goto();

      await expect(page).toHaveURL(/\/settings\/dropslanding\/?$/);
      await expect(semesterDropPage.dropCategorySelect).toBeVisible();
      await expect(semesterDropPage.dropTypeSelect).toBeVisible();
      await expect(semesterDropPage.studentIdInput).toBeVisible();
      await expect(semesterDropPage.semesterCodeSelect).toBeVisible();
      await expect(semesterDropPage.chargeInput).toBeVisible();
      await expect(semesterDropPage.reasonInput).toBeVisible();
      await expect(semesterDropPage.approvedByInput).toBeVisible();
      await expect(semesterDropPage.applicationDateInput).toBeVisible();
      await expect(semesterDropPage.approvalDateInput).toBeVisible();
      await expect(semesterDropPage.submitButton).toBeVisible();
    },
  );
});
