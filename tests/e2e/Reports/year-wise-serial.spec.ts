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

  // Blocked on 3 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Year Wise Serial with selected filters',
    { tag: ['@regression', '@reports', '@year-wise-serial'] },
    async ({ page, yearWiseSerialReportPage }) => {
      await yearWiseSerialReportPage.goto();
      await expect(page).toHaveURL(/convocation\/yearWiseSerial$/);
      await expect(yearWiseSerialReportPage.mainContainer).toBeVisible();
    },
  );
});
