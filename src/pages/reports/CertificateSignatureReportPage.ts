import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CertificateSignatureReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly signatureReportForm: Locator;
  // TODO(test-id): missing id/data-testid on degreeName select in SIMS.
  readonly degreeNameSelect: Locator;
  // TODO(test-id): missing id/data-testid on certificateType select in SIMS.
  readonly certificateTypeSelect: Locator;
  // TODO(test-id): missing id/data-testid on convocation select in SIMS.
  readonly convocationSelect: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.certificateSignatureReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.signatureReportForm = page.getByTestId('signatureReportForm');
    this.degreeNameSelect = this.signatureReportForm.locator('select[name="degreeName"]');
    this.certificateTypeSelect = this.signatureReportForm.locator('select[name="certificateType"]');
    this.convocationSelect = this.signatureReportForm.locator('select[name="convocation"]');
    this.submitButton = this.signatureReportForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.degreeNameSelect);
    await this.selectFirstValidOption(this.certificateTypeSelect);
    await this.selectFirstValidOption(this.convocationSelect);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
