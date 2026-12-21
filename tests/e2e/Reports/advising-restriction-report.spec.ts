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

  test(
    'generates Advising Restriction Report with selected filters',
    { tag: ['@regression', '@reports', '@advising-restriction-report'] },
    async ({ page, advisingRestrictionReportPage }) => {
      await advisingRestrictionReportPage.goto();
      const status = await advisingRestrictionReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getcourserestriction\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
