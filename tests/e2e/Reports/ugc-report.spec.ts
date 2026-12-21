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

  test(
    'generates UGC Report with selected filters',
    { tag: ['@regression', '@reports', '@ugc-report'] },
    async ({ page, ugcReportPage }) => {
      await ugcReportPage.goto();
      const status = await ugcReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/convocation\/ugcReport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
