import { expect, test } from '@fixtures';

test.describe('Student Enrollment List', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Student Enrollment List page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@student-enrollment-list'] },
    async ({ page, studentEnrollmentListPage }) => {
      await studentEnrollmentListPage.goto();

      await expect(page).toHaveURL(/\/common\/enrollmentlist$/);
      await expect(studentEnrollmentListPage.semesterSelect).toBeVisible();
      await expect(studentEnrollmentListPage.batchSelect).toBeVisible();
      await expect(studentEnrollmentListPage.offerIdSelect).toBeVisible();
      await expect(studentEnrollmentListPage.listTypeSelect).toBeVisible();
      await expect(studentEnrollmentListPage.showAllInput).toBeVisible();
    },
  );
});
