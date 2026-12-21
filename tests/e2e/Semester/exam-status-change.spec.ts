import { expect, test } from '@fixtures';

test.describe('Exam Status Change', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'navigates to Exam Status Change route with cached authenticated session',
    { tag: ['@smoke', '@semester', '@exam-status-change'] },
    async ({ page, examStatusChangePage }) => {
      await examStatusChangePage.goto();

      await expect(page).toHaveURL(/\/newfeature\/examstatuschange$/);
    },
  );

  // Endpoint currently returns an empty body on the server.
  test.fixme(
    'updates exam status',
    { tag: ['@regression', '@semester', '@exam-status-change'] },
    async ({ page, examStatusChangePage }) => {
      await examStatusChangePage.goto();
      await expect(page).toHaveURL(/\/newfeature\/examstatuschange$/);
    },
  );
});
