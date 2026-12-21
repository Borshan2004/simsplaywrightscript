import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CertificatePrintReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  // TODO(test-id): missing id/data-testid on Certificate Print form in SIMS.
  readonly reportForm: Locator;
  // TODO(test-id): missing id/data-testid on degreeName select in SIMS.
  readonly degreeNameSelect: Locator;
  // TODO(test-id): missing id/data-testid on certificateType select in SIMS.
  readonly certificateTypeSelect: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.certificatePrintReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.startDateInput = page.getByTestId('start_date');
    this.endDateInput = page.getByTestId('end_date');
    this.reportForm = this.mainContainer.locator('form[action*="certificateReport"]');
    this.degreeNameSelect = this.reportForm.locator('select[name="degreeName"]');
    this.certificateTypeSelect = this.reportForm.locator('select[name="certificateType"]');
    this.submitButton = this.reportForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(startDate = '2024-01-01', endDate = '2024-01-31'): Promise<number> {
    if ((await this.degreeNameSelect.locator('option').count()) > 1) {
      await this.selectFirstValidOption(this.degreeNameSelect);
    }
    if ((await this.certificateTypeSelect.locator('option').count()) > 1) {
      await this.selectFirstValidOption(this.certificateTypeSelect);
    }
    await this.startDateInput.fill(startDate);
    await this.endDateInput.fill(endDate);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
