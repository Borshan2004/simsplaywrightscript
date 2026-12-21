import { expect, test } from '@fixtures';

test.describe('Graduate Approval', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Graduate Approval page with cached authenticated session',
    { tag: ['@smoke', '@exam-control', '@graduate-approval'] },
    async ({ page, graduateApprovalPage }) => {
      await graduateApprovalPage.goto();

      await expect(page).toHaveURL(/\/convocation\/degreeApplicationLanding$/);
      await expect(graduateApprovalPage.mainContainer).toBeVisible();
    },
  );

  test(
    'submits Graduate Approval filter by convocation',
    { tag: ['@regression', '@exam-control', '@graduate-approval'] },
    async ({ page, graduateApprovalPage }) => {
      await graduateApprovalPage.goto();

      const [filterResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/convocation/degreeApplication') &&
            res.request().method() === 'POST',
        ),
        graduateApprovalPage.filterByConvocation(),
      ]);

      expect(filterResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
