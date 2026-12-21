import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CertificateDistributionReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly distributioneReportForm: Locator;
  readonly certificateTypeSelect: Locator;
  readonly convocationSelect: Locator;
  readonly degreeNameSelect: Locator;
  readonly daterangeInput: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.certificateDistributionReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.distributioneReportForm = page.getByTestId('distributioneReportForm');
    this.certificateTypeSelect = page.getByTestId('certificateType');
    this.convocationSelect = page.getByTestId('convocation');
    this.degreeNameSelect = page.getByTestId('degreeName');
    this.daterangeInput = page.getByTestId('daterange');
    this.submitButton = this.distributioneReportForm.locator('input[name="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async submitDistributionReport(): Promise<number> {
    await this.selectFirstValidOption(this.certificateTypeSelect);
    await this.selectFirstValidOption(this.convocationSelect);
    await this.selectFirstValidOption(this.degreeNameSelect);
    if (await this.daterangeInput.isVisible()) {
      await this.daterangeInput.fill('01/01/2024 - 01/31/2024');
    }
    return this.submitAndAwaitPopupPost(this.submitButton, 'certificateDistributionReport');
  }
}
