import { expect, test } from '@fixtures';

test.describe('Year Wise Serial', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Year Wise Serial page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@year-wise-serial'] },
    async ({ page, yearWiseSerialReportPage }) => {
      await yearWiseSerialReportPage.goto();

      await expect(page).toHaveURL(/convocation\/yearWiseSerial$/);
      await expect(yearWiseSerialReportPage.mainContainer).toBeVisible();
      await expect(yearWiseSerialReportPage.yearSelect).toBeVisible();
      await expect(yearWiseSerialReportPage.convocationSelect).toBeVisible();
      await expect(yearWiseSerialReportPage.dataTable).toBeVisible();
    },
  );

  test(
    'generates Year Wise Serial with selected filters',
    { tag: ['@regression', '@reports', '@year-wise-serial'] },
    async ({ page, yearWiseSerialReportPage }) => {
      await yearWiseSerialReportPage.goto();
      const status = await yearWiseSerialReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/convocation\/yearWiseSerial$/);
      await expect(yearWiseSerialReportPage.dataTable).toBeVisible();
    },
  );
});
