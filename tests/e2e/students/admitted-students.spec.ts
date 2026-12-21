import { expect, test } from '@fixtures';

test.describe('Admitted Student List', () => {
  test.slow();

  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Admitted Student List with cached authenticated session',
    { tag: ['@smoke', '@students', '@admitted-students'] },
    async ({ page, admittedStudentsPage }) => {
      await admittedStudentsPage.goto();

      await expect(page).toHaveURL(/\/common\/studentlist$/);
      await expect(admittedStudentsPage.offerSelect).toBeVisible();
      await expect(admittedStudentsPage.programSelect).toBeVisible();
      await expect(admittedStudentsPage.downloadExcelButton).toBeVisible();
      await expect(admittedStudentsPage.resultsTable).toBeVisible();
    },
  );

  test(
    'selects every semester option one by one',
    { tag: ['@regression', '@students', '@admitted-students'] },
    async ({ admittedStudentsPage }) => {
      await admittedStudentsPage.goto();

      const offerValues = await admittedStudentsPage.getAllOfferValues();
      expect(offerValues.length).toBeGreaterThan(1);

      for (const value of offerValues) {
        await admittedStudentsPage.selectOffer(value);
        await expect(admittedStudentsPage.offerSelect).toHaveValue(value);
      }
    },
  );

  test(
    'selects every program option one by one',
    { tag: ['@regression', '@students', '@admitted-students'] },
    async ({ admittedStudentsPage }) => {
      await admittedStudentsPage.goto();

      const programValues = await admittedStudentsPage.getAllProgramValues();
      expect(programValues.length).toBeGreaterThan(1);

      for (const value of programValues) {
        await admittedStudentsPage.selectProgram(value);
        await expect(admittedStudentsPage.programSelect).toHaveValue(value);
      }
    },
  );
});
