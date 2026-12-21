import { expect, test } from '@fixtures';

test.describe('Add New Section', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Add New Section page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@add-new-section'] },
    async ({ page, addNewSectionPage }) => {
      await addNewSectionPage.goto();

      await expect(page).toHaveURL(/\/common\/addsection$/);
      await expect(addNewSectionPage.sectionTable).toBeVisible();
      await expect(addNewSectionPage.addButton).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on section form inputs (see specs/08-advising-menu.md).
  test.fixme(
    'adds a new course section',
    { tag: ['@regression', '@advising', '@add-new-section'] },
    async ({ page, addNewSectionPage }) => {
      await addNewSectionPage.goto();
      await expect(page).toHaveURL(/\/common\/addsection$/);
      await expect(addNewSectionPage.sectionTable).toBeVisible();
    },
  );
});
