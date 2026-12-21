import { expect, test } from '@fixtures';

test.describe('Course & Section wise Report', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Course & Section wise Report page with cached authenticated session',
    { tag: ['@smoke', '@reports', '@course-and-section-wise-report'] },
    async ({ page, courseSectionWiseReportPage }) => {
      await courseSectionWiseReportPage.goto();

      await expect(page).toHaveURL(/report\/coursensection$/);
      await expect(courseSectionWiseReportPage.mainContainer).toBeVisible();
      await expect(courseSectionWiseReportPage.frmConfigForm).toBeVisible();
      await expect(courseSectionWiseReportPage.semesterCodeSelect).toBeVisible();
      await expect(courseSectionWiseReportPage.typeSelect).toBeVisible();
    },
  );

  test(
    'generates Course & Section wise Report with selected filters',
    { tag: ['@regression', '@reports', '@course-and-section-wise-report'] },
    async ({ page, courseSectionWiseReportPage }) => {
      await courseSectionWiseReportPage.goto();
      const status = await courseSectionWiseReportPage.generateReport();
      expect(status).toBeLessThan(400);
      await expect(page).toHaveURL(/report\/getreportcoursensection\/?$/);
      await expect(page).not.toHaveURL(/\/common\/login/);
    },
  );
});
