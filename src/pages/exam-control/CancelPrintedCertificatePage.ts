import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CancelPrintedCertificatePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly searchForm: Locator;
  readonly certificateTypeSelect: Locator;
  readonly certificateSerialInput: Locator;
  readonly viewButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.cancelPrintedCertificate);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on form, certificateSerial, and View button in SIMS
    this.searchForm = this.mainContainer.locator('form[action*="cancelCertificateSearch"]');
    this.certificateTypeSelect = page.getByTestId('type');
    this.certificateSerialInput = this.searchForm.locator('input[name="certificateSerial"]');
    this.viewButton = this.searchForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async searchCertificate(serial: string): Promise<string> {
    const certType = await this.selectFirstValidOption(this.certificateTypeSelect);
    await this.certificateSerialInput.fill(serial);
    await this.viewButton.click();
    return certType;
  }
}
