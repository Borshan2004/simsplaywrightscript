import { faker } from '@faker-js/faker';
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

  test(
    'fills faculty email request draft without writing to live database',
    { tag: ['@regression', '@others', '@faculty-email-request'] },
    async ({ page, facultyEmailRequestPage }) => {
      const sampleEmail = faker.internet.email({ provider: 'northsouth.edu' }).toLowerCase();

      await facultyEmailRequestPage.goto();
      await facultyEmailRequestPage.fillFirstEmailDraft(sampleEmail);

      await expect(page).toHaveURL(/\/faculties\/facultyEmailRequest$/);
      await expect(facultyEmailRequestPage.firstEmailInput).toHaveValue(sampleEmail);
      await expect(facultyEmailRequestPage.firstSaveButton).toBeVisible();
      await expect(facultyEmailRequestPage.firstSaveButton).toBeEnabled();
    },
  );
});
