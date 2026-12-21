import { expect, test } from '@fixtures';

test.describe('Degree Applicant (Deviation Only)', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Degree Applicant (Deviation Only) page with cached authenticated session',
    { tag: ['@smoke', '@exam-control', '@degree-applicant'] },
    async ({ page, degreeApplicantPage }) => {
      await degreeApplicantPage.goto();

      await expect(page).toHaveURL(/\/convocation\/index$/);
      await expect(degreeApplicantPage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on meetingNumber, studentNumber, decision, comments, and Add button (see specs/14-exam-control-menu.md).
  test.fixme(
    'adds a degree applicant with deviation',
    { tag: ['@regression', '@exam-control', '@degree-applicant'] },
    async ({ page, degreeApplicantPage }) => {
      await degreeApplicantPage.goto();
      await expect(page).toHaveURL(/\/convocation\/index$/);
      await expect(degreeApplicantPage.mainContainer).toBeVisible();
    },
  );
});
