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

  // Blocked on 2 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Valedictorian Report with selected filters',
    { tag: ['@regression', '@reports', '@valedictorian-report'] },
    async ({ page, valedictorianReportPage }) => {
      await valedictorianReportPage.goto();
      await expect(page).toHaveURL(/convocation\/valedictorianReport$/);
      await expect(valedictorianReportPage.mainContainer).toBeVisible();
    },
  );
});
