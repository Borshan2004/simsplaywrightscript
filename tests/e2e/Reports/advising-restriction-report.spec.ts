import { expect, test } from '@fixtures';

test.describe('Advising Restriction Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Restriction Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@advising-restriction-report'] },
    async ({ page, advisingRestrictionReportPage }) => {
      await advisingRestrictionReportPage.goto();

      await expect(page).toHaveURL(/report\/courserestriction$/);
      await expect(advisingRestrictionReportPage.mainContainer).toBeVisible();
      await expect(advisingRestrictionReportPage.frmConfigForm).toBeVisible();
      await expect(advisingRestrictionReportPage.courseCodeSelect).toBeAttached();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Advising Restriction Report with selected filters',
    { tag: ['@regression', '@reports', '@advising-restriction-report'] },
    async ({ page, advisingRestrictionReportPage }) => {
      await advisingRestrictionReportPage.goto();
      await expect(page).toHaveURL(/report\/courserestriction$/);
      await expect(advisingRestrictionReportPage.mainContainer).toBeVisible();
    },
  );
});
