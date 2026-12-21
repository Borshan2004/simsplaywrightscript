import { expect, test } from '@fixtures';

test.describe('Valedictorian Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Valedictorian Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@valedictorian-report'] },
    async ({ page, valedictorianReportPage }) => {
      await valedictorianReportPage.goto();

      await expect(page).toHaveURL(/convocation\/valedictorianReport$/);
      await expect(valedictorianReportPage.mainContainer).toBeVisible();
      await expect(valedictorianReportPage.form).toBeVisible();
      await expect(valedictorianReportPage.yearSelect).toBeVisible();
      await expect(valedictorianReportPage.convocationSelect).toBeVisible();
    },
  );

  test(
    'generates Valedictorian Report with selected filters',
    { tag: ['@regression', '@reports', '@valedictorian-report'] },
    async ({ page, valedictorianReportPage }) => {
      await valedictorianReportPage.goto();
      const status = await valedictorianReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/convocation\/valedictorianReport\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
