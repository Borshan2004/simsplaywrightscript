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

  test(
    'searches sections for faculty change without mutating records',
    { tag: ['@regression', '@advising', '@section-faculty-change'] },
    async ({ page, sectionFacultyChangePage }) => {
      await sectionFacultyChangePage.goto();

      const [searchResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            res.url().includes('/common/searchsectionfaculty') && res.request().method() === 'POST',
        ),
        sectionFacultyChangePage.searchSections('CSE115', '1'),
      ]);

      expect(searchResponse.status()).toBeLessThan(400);
      await expect(page).not.toHaveURL(/\/common\/login$/);
    },
  );
});
