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

  test(
    'searches sections for seat capacity without mutating records',
    { tag: ['@regression', '@advising', '@section-seat-capacity'] },
    async ({ page, sectionSeatCapacityPage }) => {
      await sectionSeatCapacityPage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/searchsectionseat') && res.request().method() === 'POST',
        ),
        sectionSeatCapacityPage.searchSections('CSE115', '1'),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
