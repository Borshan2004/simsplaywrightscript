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

  test(
    'generates Degree Application , Website Report with selected filters',
    { tag: ['@regression', '@reports', '@degree-application-website-report'] },
    async ({ page, degreeApplicationWebsiteReportPage }) => {
      await degreeApplicationWebsiteReportPage.goto();
      const popup = await degreeApplicationWebsiteReportPage.submitApplicationReport();
      await expect(popup).not.toHaveURL(/\/common\/login/);
      await expect(page).toHaveURL(/convocation\/degreeApplicationReport$/);
      await popup.close();
    },
  );
});
