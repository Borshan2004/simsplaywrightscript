import { expect, test } from '@fixtures';

test.describe('Advising Configuration', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Advising Configuration page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@advising-config'] },
    async ({ page, advisingConfigPage }) => {
      await advisingConfigPage.goto();

      await expect(page).toHaveURL(/\/control\/config$/);
      await expect(advisingConfigPage.configForm).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on form fields and Save button (see specs/07-advising-config.md).
  test.fixme(
    'fills all Advising Configuration blocks and saves',
    { tag: ['@regression', '@advising', '@advising-config'] },
    async ({ page, advisingConfigPage }) => {
      await advisingConfigPage.goto();
      await expect(page).toHaveURL(/\/control\/config$/);
      await expect(advisingConfigPage.configForm).toBeVisible();
    },
  );
});
