import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CertificateCancellationReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly tableDataTable: Locator;
  // TODO(test-id): missing id/data-testid on Certificate Cancellation form and controls in SIMS.
  readonly reportForm: Locator;
  // TODO(test-id): missing id/data-testid on certificateType select in SIMS.
  readonly certificateTypeSelect: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.certificateCancellationReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.tableDataTable = page.getByTestId('TableData');
    this.reportForm = this.mainContainer.locator('form[action*="certificateCancellationReport"]');
    this.certificateTypeSelect = this.reportForm.locator('select[name="certificateType"]');
    this.submitButton = this.reportForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.certificateTypeSelect);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
