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

  constructor(page: Page) {
    super(page, ROUTES.certificateSignatureReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.signatureReportForm = page.getByTestId('signatureReportForm');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
