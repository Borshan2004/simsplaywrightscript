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

  // Blocked on missing id / data-testid attributes on semesterID select and action buttons (see specs/12-others-menu.md).
  test.fixme(
    'displays student status detail for a student and semester',
    { tag: ['@regression', '@others', '@student-status-detail'] },
    async ({ page, studentStatusDetailPage }) => {
      await studentStatusDetailPage.goto();
      await expect(page).toHaveURL(/\/control\/studentstatus$/);
      await expect(studentStatusDetailPage.statusForm).toBeVisible();
    },
  );
});
