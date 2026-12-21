import { expect, test } from '@fixtures';

test.describe('Course Offer Setup', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Course Offer Setup page with cached authenticated session',
    { tag: ['@smoke', '@semester', '@course-offer-setup'] },
    async ({ page, courseOfferSetupPage }) => {
      await courseOfferSetupPage.goto();

      await expect(page).toHaveURL(/\/settings\/courseofferlanding$/);
      await expect(courseOfferSetupPage.mainContainer).toBeVisible();
      await expect(courseOfferSetupPage.semesterSelect).toBeVisible();
    },
  );

  test(
    'views course offer setup for a selected semester',
    { tag: ['@regression', '@semester', '@course-offer-setup'] },
    async ({ page, courseOfferSetupPage }) => {
      await courseOfferSetupPage.goto();
      const semester = await courseOfferSetupPage.viewSelectedSemesterOffers();

      await expect(page).toHaveURL(new RegExp(`/common/offers/${semester}$`));
    },
  );
});
