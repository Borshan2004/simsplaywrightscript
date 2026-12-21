import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DistinctionReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly form: Locator;
  readonly yearSelect: Locator;
  readonly convocationSelect: Locator;
  readonly degreeSelect: Locator;
  readonly distinctionSelect: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.distinctionReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.form = page.getByTestId('form');
    this.yearSelect = page.getByTestId('year');
    this.convocationSelect = page.getByTestId('convocation');
    this.degreeSelect = page.getByTestId('degree');
    this.distinctionSelect = page.getByTestId('distinction');
    this.submitButton = this.form.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async submitDistinctionReport(): Promise<number> {
    await this.selectFirstValidOption(this.yearSelect);
    await this.selectFirstValidOption(this.degreeSelect);
    await this.selectFirstValidOption(this.distinctionSelect);
    return this.submitAndAwaitPopupPost(this.submitButton, 'distinctionReport');
  }
}
