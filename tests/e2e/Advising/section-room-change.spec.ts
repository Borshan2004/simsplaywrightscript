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

  // Blocked on missing id / data-testid attribute on submit button (see specs/08-advising-menu.md).
  test.fixme(
    'searches and updates section room',
    { tag: ['@regression', '@advising', '@section-room-change'] },
    async ({ page, sectionRoomChangePage }) => {
      await sectionRoomChangePage.goto();
      await expect(page).toHaveURL(/\/common\/editsectionroom$/);
      await expect(sectionRoomChangePage.searchForm).toBeVisible();
    },
  );
});
