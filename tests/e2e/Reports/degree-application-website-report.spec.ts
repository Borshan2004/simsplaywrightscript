import { expect, test } from '@fixtures';

test.describe('Degree Application , Website Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Degree Application , Website Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@degree-application-website-report'] },
    async ({ page, degreeApplicationWebsiteReportPage }) => {
      await degreeApplicationWebsiteReportPage.goto();

      await expect(page).toHaveURL(/convocation\/degreeApplicationReport$/);
      await expect(degreeApplicationWebsiteReportPage.mainContainer).toBeVisible();
      await expect(degreeApplicationWebsiteReportPage.form).toBeVisible();
      await expect(degreeApplicationWebsiteReportPage.yearSelect).toBeVisible();
      await expect(degreeApplicationWebsiteReportPage.convocationSelect).toBeVisible();
    },
  );

  // Blocked on 4 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Degree Application , Website Report with selected filters',
    { tag: ['@regression', '@reports', '@degree-application-website-report'] },
    async ({ page, degreeApplicationWebsiteReportPage }) => {
      await degreeApplicationWebsiteReportPage.goto();
      await expect(page).toHaveURL(/convocation\/degreeApplicationReport$/);
      await expect(degreeApplicationWebsiteReportPage.mainContainer).toBeVisible();
    },
  );
});
