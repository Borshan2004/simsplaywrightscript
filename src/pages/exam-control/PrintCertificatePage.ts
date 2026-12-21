import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PrintCertificatePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly certificateForm: Locator;
  readonly studentIdInput: Locator;
  readonly degreeNameSelect: Locator;
  readonly convocationSelect: Locator;
  readonly certificateTypeSelect: Locator;
  readonly certificateSerialInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.printCertificate);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on form and Submit button in SIMS Print Certificate
    this.certificateForm = this.mainContainer.locator('form[action*="getMainCertificate"]');
    this.studentIdInput = page.getByTestId('studentid');
    this.degreeNameSelect = page.getByTestId('degreeName');
    this.convocationSelect = page.getByTestId('convocation');
    this.certificateTypeSelect = page.getByTestId('certificateType');
    this.certificateSerialInput = page.getByTestId('certificateSerial');
    this.submitButton = this.certificateForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async fillCertificateDraft(
    studentId: string,
    serial: string,
  ): Promise<{
    degree: string;
    convocation: string;
    certificateType: string;
  }> {
    await this.studentIdInput.fill(studentId);
    const degree = await this.selectFirstValidOption(this.degreeNameSelect);
    const convocation = await this.selectFirstValidOption(this.convocationSelect);
    const certificateType = await this.selectFirstValidOption(this.certificateTypeSelect);
    await this.certificateSerialInput.fill(serial);
    return { degree, convocation, certificateType };
  }
}
