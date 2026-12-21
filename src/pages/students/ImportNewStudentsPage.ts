import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ImportNewStudentsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly importForm: Locator;
  readonly tableSelect: Locator;
  readonly fieldsSelect: Locator;
  readonly csvFileInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importNewStudents);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.importForm = page.getByTestId('frmConfig');
    this.tableSelect = page.getByTestId('select');
    this.fieldsSelect = page.getByTestId('fields');
    // TODO(test-id): missing id/data-testid on csvfile and submit button in SIMS
    this.csvFileInput = this.importForm.locator('input[name="csvfile"]');
    this.saveButton = this.importForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.importForm.waitFor({ state: 'visible' });
  }

  async selectFieldAndAttachCsv(fieldValue: string, fileName = 'new-students.csv'): Promise<void> {
    await this.tableSelect.selectOption(fieldValue);
    await this.attachSampleCsv(this.csvFileInput, fileName, `${fieldValue}\nCSE\n`);
  }
}
