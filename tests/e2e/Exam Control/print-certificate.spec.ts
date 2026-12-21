import { faker } from '@faker-js/faker';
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

  test(
    'fills Print Certificate form fields without writing to live database',
    { tag: ['@regression', '@exam-control', '@print-certificate'] },
    async ({ page, printCertificatePage }) => {
      const sampleStudentId = faker.string.numeric(7);
      const sampleSerial = faker.string.numeric(6);

      await printCertificatePage.goto();
      const { degree, convocation, certificateType } =
        await printCertificatePage.fillCertificateDraft(sampleStudentId, sampleSerial);

      await expect(page).toHaveURL(/\/certificate\/index$/);
      await expect(printCertificatePage.studentIdInput).toHaveValue(sampleStudentId);
      await expect(printCertificatePage.degreeNameSelect).toHaveValue(degree);
      await expect(printCertificatePage.convocationSelect).toHaveValue(convocation);
      await expect(printCertificatePage.certificateTypeSelect).toHaveValue(certificateType);
      await expect(printCertificatePage.certificateSerialInput).toHaveValue(sampleSerial);
      await expect(printCertificatePage.submitButton).toBeVisible();
      await expect(printCertificatePage.submitButton).toBeEnabled();
    },
  );
});
