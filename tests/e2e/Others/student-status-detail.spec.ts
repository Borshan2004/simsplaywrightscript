import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Student Status Detail', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Student Status Detail page with cached authenticated session',
    { tag: ['@smoke', '@others', '@student-status-detail'] },
    async ({ page, studentStatusDetailPage }) => {
      await studentStatusDetailPage.goto();

      await expect(page).toHaveURL(/\/control\/studentstatus$/);
      await expect(studentStatusDetailPage.statusForm).toBeVisible();
      await expect(studentStatusDetailPage.studentIdInput).toBeVisible();
    },
  );

  test(
    'displays student status detail for a student and semester',
    { tag: ['@regression', '@others', '@student-status-detail'] },
    async ({ page, studentStatusDetailPage }) => {
      const sampleStudentId = faker.string.numeric(7);

      await studentStatusDetailPage.goto();

      const [statusResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/viewstudentstatus') && res.request().method() === 'POST',
        ),
        studentStatusDetailPage.viewStudentStatus(sampleStudentId),
      ]);

      expect(statusResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
