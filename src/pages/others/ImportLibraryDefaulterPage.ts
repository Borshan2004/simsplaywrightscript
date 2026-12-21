import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ImportLibraryDefaulterPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly importForm: Locator;
  readonly csvFileInput: Locator;
  readonly clearAllCheckbox: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importLibraryDefaulter);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.importForm = page.getByTestId('frmConfig');
    // TODO(test-id): missing id/data-testid on csvfile, clearall, and Save button in SIMS
    this.csvFileInput = this.importForm.locator('input[name="csvfile"]');
    this.clearAllCheckbox = this.importForm.locator('input[name="clearall"]');
    this.saveButton = this.importForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.importForm.waitFor({ state: 'visible' });
  }

  async prepareCsvImport(fileName = 'library-defaulters.csv'): Promise<void> {
    await this.attachSampleCsv(this.csvFileInput, fileName, 'studentID,fine\n1000001,0\n');
    await this.clearAllCheckbox.check();
  }
}
