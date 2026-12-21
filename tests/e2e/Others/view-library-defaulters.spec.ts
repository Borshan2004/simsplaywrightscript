import { expect, test } from '@fixtures';

test.describe('View Library Defaulters', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads View Library Defaulters page with cached authenticated session',
    { tag: ['@smoke', '@others', '@view-library-defaulters'] },
    async ({ page, viewLibraryDefaultersPage }) => {
      await viewLibraryDefaultersPage.goto();

      await expect(page).toHaveURL(/\/control\/viewlibrarydefaulter$/);
      await expect(viewLibraryDefaultersPage.navMenu).toBeVisible();
    },
  );

  // Blocked on missing content-level id / data-testid attributes on View Library Defaulters page (see specs/12-others-menu.md).
  test.fixme(
    'displays library defaulter records',
    { tag: ['@regression', '@others', '@view-library-defaulters'] },
    async ({ page, viewLibraryDefaultersPage }) => {
      await viewLibraryDefaultersPage.goto();
      await expect(page).toHaveURL(/\/control\/viewlibrarydefaulter$/);
      await expect(viewLibraryDefaultersPage.navMenu).toBeVisible();
    },
  );
});
