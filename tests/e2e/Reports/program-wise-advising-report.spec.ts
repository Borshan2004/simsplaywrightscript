import { expect, test } from '@fixtures';

test.describe('Program wise Advising Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Program wise Advising Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@program-wise-advising-report'] },
    async ({ page, programWiseAdvisingReportPage }) => {
      await programWiseAdvisingReportPage.goto();

      await expect(page).toHaveURL(/report\/programadvising$/);
      await expect(programWiseAdvisingReportPage.mainContainer).toBeVisible();
      await expect(programWiseAdvisingReportPage.frmConfigForm).toBeVisible();
      await expect(programWiseAdvisingReportPage.semesterCodeSelect).toBeVisible();
      await expect(programWiseAdvisingReportPage.typeSelect).toBeVisible();
    },
  );

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Program wise Advising Report with selected filters',
    { tag: ['@regression', '@reports', '@program-wise-advising-report'] },
    async ({ page, programWiseAdvisingReportPage }) => {
      await programWiseAdvisingReportPage.goto();
      await expect(page).toHaveURL(/report\/programadvising$/);
      await expect(programWiseAdvisingReportPage.mainContainer).toBeVisible();
    },
  );
});
