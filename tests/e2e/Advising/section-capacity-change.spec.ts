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

  test(
    'searches department sections for capacity change without mutating records',
    { tag: ['@regression', '@advising', '@section-capacity-change'] },
    async ({ page, sectionCapacityChangePage }) => {
      await sectionCapacityChangePage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/searchdeptsection') && res.request().method() === 'POST',
        ),
        sectionCapacityChangePage.searchSections('CSE115', '1'),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
