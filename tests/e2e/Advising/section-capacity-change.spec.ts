import { expect, test } from '@fixtures';

test.describe('Section Capacity Change', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Section Capacity Change page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@section-capacity-change'] },
    async ({ page, sectionCapacityChangePage }) => {
      await sectionCapacityChangePage.goto();

      await expect(page).toHaveURL(/\/common\/capacitychange$/);
      await expect(sectionCapacityChangePage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on search/update controls (see specs/08-advising-menu.md).
  test.fixme(
    'searches and changes department section capacity',
    { tag: ['@regression', '@advising', '@section-capacity-change'] },
    async ({ page, sectionCapacityChangePage }) => {
      await sectionCapacityChangePage.goto();
      await expect(page).toHaveURL(/\/common\/capacitychange$/);
      await expect(sectionCapacityChangePage.mainContainer).toBeVisible();
    },
  );
});
