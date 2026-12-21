import { expect, test } from '@fixtures';

test.describe('View Advising Schedule', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads View Advising Schedule page with cached authenticated session',
    { tag: ['@smoke', '@advising', '@view-advising-schedule'] },
    async ({ page, viewAdvisingSchedulePage }) => {
      await viewAdvisingSchedulePage.goto();

      await expect(page).toHaveURL(/\/control\/viewschedule$/);
      await expect(viewAdvisingSchedulePage.contentWrapper).toBeVisible();
    },
  );
});
