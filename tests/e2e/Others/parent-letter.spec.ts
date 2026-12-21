import { faker } from '@faker-js/faker';
import { expect, test } from '@fixtures';

test.describe('Parent Letter', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Parent Letter page with cached authenticated session',
    { tag: ['@smoke', '@others', '@parent-letter'] },
    async ({ page, parentLetterPage }) => {
      await parentLetterPage.goto();

      await expect(page).toHaveURL(/\/common\/parentletter$/);
      await expect(parentLetterPage.startIdInput).toBeVisible();
      await expect(parentLetterPage.endIdInput).toBeVisible();
      await expect(parentLetterPage.letterTextarea).toBeVisible();
    },
  );

  test(
    'generates parent letter for student range',
    { tag: ['@regression', '@others', '@parent-letter'] },
    async ({ page, parentLetterPage }) => {
      const startId = faker.string.numeric(7);
      const endId = faker.string.numeric(7);
      const studentId = faker.string.numeric(7);

      await parentLetterPage.goto();

      const [popup] = await Promise.all([
        page.context().waitForEvent('page'),
        parentLetterPage.generateParentLetter(
          startId,
          endId,
          studentId,
          'Automated parent letter verification body',
        ),
      ]);

      await popup.waitForLoadState('domcontentloaded');
      await expect(popup).toHaveURL(/\/common\/getparentletter/);
      await expect(popup).not.toHaveURL(/\/common\/login$/);
      await popup.close();
    },
  );
});
