import { expect, test } from '@fixtures';

test.describe('Section Room Change', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Section Room Change page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@section-room-change'] },
    async ({ page, sectionRoomChangePage }) => {
      await sectionRoomChangePage.goto();

      await expect(page).toHaveURL(/\/common\/editsectionroom$/);
      await expect(sectionRoomChangePage.searchForm).toBeVisible();
      await expect(sectionRoomChangePage.semesterSelect).toBeVisible();
      await expect(sectionRoomChangePage.courseInput).toBeVisible();
      await expect(sectionRoomChangePage.sectionInput).toBeVisible();
    },
  );

  test(
    'searches sections for room change without mutating records',
    { tag: ['@regression', '@advising', '@section-room-change'] },
    async ({ page, sectionRoomChangePage }) => {
      await sectionRoomChangePage.goto();

      const status = await sectionRoomChangePage.searchSections('CSE115', '1');

      expect(status ?? 200).toBeLessThan(400);
      await expect(page).toHaveURL(/\/common\/(edit|search)sectionroom/);
      await expect(page.getByTestId('navbar')).toBeVisible();
    },
  );
});
