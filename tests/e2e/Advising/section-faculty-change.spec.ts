import { expect, test } from '@fixtures';

test.describe('Section Faculty Change', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Section Faculty Change page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@section-faculty-change'] },
    async ({ page, sectionFacultyChangePage }) => {
      await sectionFacultyChangePage.goto();

      await expect(page).toHaveURL(/\/common\/editsectionfaculty$/);
      await expect(sectionFacultyChangePage.mainContainer).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on search/update controls (see specs/08-advising-menu.md).
  test.fixme(
    'searches and updates section faculty',
    { tag: ['@regression', '@advising', '@section-faculty-change'] },
    async ({ page, sectionFacultyChangePage }) => {
      await sectionFacultyChangePage.goto();
      await expect(page).toHaveURL(/\/common\/editsectionfaculty$/);
      await expect(sectionFacultyChangePage.mainContainer).toBeVisible();
    },
  );
});
