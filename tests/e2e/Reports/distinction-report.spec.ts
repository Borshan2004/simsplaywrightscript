import { expect, test } from '@fixtures';

test.describe('Distinction Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Distinction Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@distinction-report'] },
    async ({ page, distinctionReportPage }) => {
      await distinctionReportPage.goto();

      await expect(page).toHaveURL(/convocation\/distinctionReport$/);
      await expect(distinctionReportPage.mainContainer).toBeVisible();
      await expect(distinctionReportPage.form).toBeVisible();
      await expect(distinctionReportPage.yearSelect).toBeVisible();
      await expect(distinctionReportPage.convocationSelect).toBeVisible();
      await expect(distinctionReportPage.degreeSelect).toBeVisible();
      await expect(distinctionReportPage.distinctionSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Distinction Report with selected filters',
    { tag: ['@regression', '@reports', '@distinction-report'] },
    async ({ page, distinctionReportPage }) => {
      await distinctionReportPage.goto();
      await expect(page).toHaveURL(/convocation\/distinctionReport$/);
      await expect(distinctionReportPage.mainContainer).toBeVisible();
    },
  );
});
