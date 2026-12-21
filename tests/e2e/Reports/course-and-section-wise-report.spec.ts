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

  // Blocked on 1 control(s) missing id / data-testid attributes (see specs/11-reports-menu.md).
  test.fixme(
    'generates Course & Section wise Report with selected filters',
    { tag: ['@regression', '@reports', '@course-and-section-wise-report'] },
    async ({ page, courseSectionWiseReportPage }) => {
      await courseSectionWiseReportPage.goto();
      await expect(page).toHaveURL(/report\/coursensection$/);
      await expect(courseSectionWiseReportPage.mainContainer).toBeVisible();
    },
  );
});
