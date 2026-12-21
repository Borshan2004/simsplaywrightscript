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

  // Blocked on missing id / data-testid attributes on remaining setup controls (see specs/09-semester-menu.md).
  test.fixme(
    'saves course offer setup',
    { tag: ['@regression', '@semester', '@course-offer-setup'] },
    async ({ page, courseOfferSetupPage }) => {
      await courseOfferSetupPage.goto();
      await expect(page).toHaveURL(/\/settings\/courseofferlanding$/);
      await expect(courseOfferSetupPage.semesterSelect).toBeVisible();
    },
  );
});
