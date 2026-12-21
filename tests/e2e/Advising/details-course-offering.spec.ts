import { expect, test } from '@fixtures';

test.describe('Details Course Offering', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Details Course Offering page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@details-course-offering'] },
    async ({ page, detailsCourseOfferingPage }) => {
      await detailsCourseOfferingPage.goto();

      await expect(page).toHaveURL(/\/common\/detailoffers$/);
      await expect(detailsCourseOfferingPage.detailOffersTable).toBeVisible();
      await expect(detailsCourseOfferingPage.semesterCodeSelect).toBeVisible();
    },
  );
});
