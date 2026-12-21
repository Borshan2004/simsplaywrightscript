import { expect, test } from '@fixtures';

test.describe('Section Seat Capacity (Individual)', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Section Seat Capacity page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@section-seat-capacity'] },
    async ({ page, sectionSeatCapacityPage }) => {
      await sectionSeatCapacityPage.goto();

      await expect(page).toHaveURL(/\/common\/editsectionseat$/);
      await expect(sectionSeatCapacityPage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on search/update controls (see specs/08-advising-menu.md).
  test.fixme(
    'searches and updates individual section seat capacity',
    { tag: ['@regression', '@advising', '@section-seat-capacity'] },
    async ({ page, sectionSeatCapacityPage }) => {
      await sectionSeatCapacityPage.goto();
      await expect(page).toHaveURL(/\/common\/editsectionseat$/);
      await expect(sectionSeatCapacityPage.mainContainer).toBeVisible();
    },
  );
});
