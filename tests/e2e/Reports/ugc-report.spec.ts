import { expect, test } from '@fixtures';

test.describe('UGC Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads UGC Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@ugc-report'] },
    async ({ page, ugcReportPage }) => {
      await ugcReportPage.goto();

      await expect(page).toHaveURL(/convocation\/ugcReport$/);
      await expect(ugcReportPage.mainContainer).toBeVisible();
      await expect(ugcReportPage.form).toBeVisible();
      await expect(ugcReportPage.yearSelect).toBeVisible();
      await expect(ugcReportPage.convocationSelect).toBeVisible();
    },
  );

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates UGC Report with selected filters',
    { tag: ['@regression', '@reports', '@ugc-report'] },
    async ({ page, ugcReportPage }) => {
      await ugcReportPage.goto();
      await expect(page).toHaveURL(/convocation\/ugcReport$/);
      await expect(ugcReportPage.mainContainer).toBeVisible();
    },
  );
});
