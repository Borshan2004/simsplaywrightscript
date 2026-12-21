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

  // Blocked on missing id / data-testid attributes on convocation select and Submit button (see specs/14-exam-control-menu.md).
  test.fixme(
    'submits Graduate Approval filter by convocation',
    { tag: ['@regression', '@exam-control', '@graduate-approval'] },
    async ({ page, graduateApprovalPage }) => {
      await graduateApprovalPage.goto();
      await expect(page).toHaveURL(/\/convocation\/degreeApplicationLanding$/);
      await expect(graduateApprovalPage.mainContainer).toBeVisible();
    },
  );
});
