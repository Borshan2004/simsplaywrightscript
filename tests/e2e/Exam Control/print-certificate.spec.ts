import { expect, test } from '@fixtures';

test.describe('Print Certificate', () => {
  test.beforeEach(({ page }) => {
    page.setDefaultNavigationTimeout(60_000);
  });

  test(
    'loads Print Certificate page with cached authenticated session',
    { tag: ['@smoke', '@exam-control', '@print-certificate'] },
    async ({ page, printCertificatePage }) => {
      await printCertificatePage.goto();

      await expect(page).toHaveURL(/\/certificate\/index$/);
      await expect(printCertificatePage.mainContainer).toBeVisible();
      await expect(printCertificatePage.studentIdInput).toBeVisible();
      await expect(printCertificatePage.degreeNameSelect).toBeVisible();
      await expect(printCertificatePage.convocationSelect).toBeVisible();
      await expect(printCertificatePage.certificateTypeSelect).toBeVisible();
      await expect(printCertificatePage.certificateSerialInput).toBeVisible();
    },
  );

  // Blocked on missing id / data-testid attribute on form and Submit button (see specs/14-exam-control-menu.md).
  test.fixme(
    'submits Print Certificate form for a student',
    { tag: ['@regression', '@exam-control', '@print-certificate'] },
    async ({ page, printCertificatePage }) => {
      await printCertificatePage.goto();
      await expect(page).toHaveURL(/\/certificate\/index$/);
      await expect(printCertificatePage.mainContainer).toBeVisible();
    },
  );
});
