import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AdmittedStudentsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly offerSelect: Locator;
  readonly programSelect: Locator;
  readonly downloadExcelButton: Locator;
  readonly resultsTable: Locator;

  constructor(page: Page) {
    super(page, ROUTES.admittedStudents);
    this.navbar = new NavbarComponent(page, 'navbar');

    this.offerSelect = page.getByTestId('offerid');
    this.programSelect = page.getByTestId('prog');
    // TODO(test-id): missing id/data-testid on Download Excel File button in SIMS
    this.downloadExcelButton = page.locator('input[onclick="downloadexcel()"]');
    // TODO(test-id): missing id/data-testid on Admitted Student List results table in SIMS
    this.resultsTable = page.locator('table.table-bordered');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.offerSelect.waitFor({ state: 'visible' });
  }

  async getAllOfferValues(): Promise<string[]> {
    return this.offerSelect
      .locator('option')
      .evaluateAll((options) => options.map((opt) => (opt as HTMLOptionElement).value));
  }

  async getAllProgramValues(): Promise<string[]> {
    return this.programSelect
      .locator('option')
      .evaluateAll((options) => options.map((opt) => (opt as HTMLOptionElement).value));
  }

  async selectOffer(value: string): Promise<void> {
    await this.offerSelect.selectOption(value);
  }

  async selectProgram(value: string): Promise<void> {
    await this.programSelect.selectOption(value);
  }
}
