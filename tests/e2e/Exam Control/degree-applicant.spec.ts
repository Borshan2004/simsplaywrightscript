import { faker } from '@faker-js/faker';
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

  test(
    'fills degree applicant deviation fields without writing to live database',
    { tag: ['@regression', '@exam-control', '@degree-applicant'] },
    async ({ page, degreeApplicantPage }) => {
      const sampleStudentId = faker.string.numeric(7);
      const comment = 'Automated deviation verification draft';

      await degreeApplicantPage.goto();
      const decision = await degreeApplicantPage.fillDegreeApplicantDraft(sampleStudentId, comment);

      await expect(page).toHaveURL(/\/convocation\/index$/);
      await expect(degreeApplicantPage.studentNumberInput).toHaveValue(sampleStudentId);
      await expect(degreeApplicantPage.decisionSelect).toHaveValue(decision);
      await expect(degreeApplicantPage.commentsInput).toHaveValue(comment);
      await expect(degreeApplicantPage.addButton).toBeVisible();
      await expect(degreeApplicantPage.addButton).toBeEnabled();
    },
  );
});
