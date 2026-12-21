import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly semesterCodeSelect: Locator;
  readonly programSelect: Locator;
  readonly typeSelect: Locator;
  // TODO(test-id): missing id/data-testid on summary checkbox in SIMS.
  readonly summaryCheckbox: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.studentReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
    this.programSelect = page.getByTestId('program');
    this.typeSelect = page.getByTestId('type');
    this.summaryCheckbox = this.frmConfigForm.locator('input[name="summary"]');
    this.submitButton = this.frmConfigForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.semesterCodeSelect);
    await this.selectFirstValidOption(this.programSelect);
    await this.selectFirstValidOption(this.typeSelect);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
