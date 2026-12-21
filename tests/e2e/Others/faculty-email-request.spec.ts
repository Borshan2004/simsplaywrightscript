import { expect, test } from '@fixtures';

test.describe('Faculty Email Request', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Faculty Email Request page with cached authenticated session',
    { tag: ['@smoke', '@others', '@faculty-email-request'] },
    async ({ page, facultyEmailRequestPage }) => {
      await facultyEmailRequestPage.goto();

      await expect(page).toHaveURL(/\/faculties\/facultyEmailRequest$/);
      await expect(facultyEmailRequestPage.requestTable).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attributes on request action and modal close buttons (see specs/12-others-menu.md).
  test.fixme(
    'submits faculty email request',
    { tag: ['@regression', '@others', '@faculty-email-request'] },
    async ({ page, facultyEmailRequestPage }) => {
      await facultyEmailRequestPage.goto();
      await expect(page).toHaveURL(/\/faculties\/facultyEmailRequest$/);
      await expect(facultyEmailRequestPage.requestTable).toBeVisible();
    },
  );
});
