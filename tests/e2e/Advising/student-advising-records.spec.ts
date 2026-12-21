import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Student Advising Records', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Student Advising Records page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@student-advising-records'] },
    async ({ page, studentAdvisingRecordsPage }) => {
      await studentAdvisingRecordsPage.goto();

      await expect(page).toHaveURL(/\/common\/advising$/);
      await expect(studentAdvisingRecordsPage.advisingForm).toBeVisible();
      await expect(studentAdvisingRecordsPage.studentIdInput).toBeVisible();
    },
  );

  test(
    'searches student advising records by student ID',
    { tag: ['@regression', '@advising', '@student-advising-records'] },
    async ({ page, studentAdvisingRecordsPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await studentAdvisingRecordsPage.goto();

      const [viewResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/viewsingleadvising') && res.request().method() === 'POST',
        ),
        studentAdvisingRecordsPage.searchAdvisingRecords(sampleStudentId),
      ]);

      expect(viewResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
