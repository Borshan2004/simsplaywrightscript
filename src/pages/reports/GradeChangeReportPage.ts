import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class GradeChangeReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly programSelect: Locator;
  readonly semesterSelect: Locator;
  readonly startdateInput: Locator;
  readonly enddateInput: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.gradeChangeReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.programSelect = page.getByTestId('program');
    this.semesterSelect = page.getByTestId('semester');
    this.startdateInput = page.getByTestId('startdate');
    this.enddateInput = page.getByTestId('enddate');
    this.submitButton = this.frmConfigForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.programSelect);
    await this.selectFirstValidOption(this.semesterSelect);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
