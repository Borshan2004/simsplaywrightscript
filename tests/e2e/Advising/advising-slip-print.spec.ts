import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Advising Slip Print', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Slip Print page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-slip-print'] },
    async ({ page, advisingSlipPrintPage }) => {
      await advisingSlipPrintPage.goto();

      await expect(page).toHaveURL(/\/common\/semesterslip$/);
      await expect(advisingSlipPrintPage.advisingForm).toBeVisible();
      await expect(advisingSlipPrintPage.studentIdInput).toBeVisible();
      await expect(advisingSlipPrintPage.semesterSelect).toBeVisible();
    },
  );

  test(
    'prints Advising Slip for a student and semester',
    { tag: ['@regression', '@advising', '@advising-slip-print'] },
    async ({ page, advisingSlipPrintPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await advisingSlipPrintPage.goto();
      const semester = await advisingSlipPrintPage.viewAdvisingSlip(sampleStudentId);

      await expect(page).toHaveURL(
        new RegExp(`/common/printsemesterslip/${sampleStudentId}/${semester}$`),
      );
    },
  );
});
