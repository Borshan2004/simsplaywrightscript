import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ConvocationBrochureReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly form: Locator;
  readonly yearSelect: Locator;
  readonly convocationSelect: Locator;
  readonly degreeCodeSelect: Locator;
  readonly majorSelect: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.convocationBrochureReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.form = page.getByTestId('form');
    this.yearSelect = page.getByTestId('year');
    this.convocationSelect = page.getByTestId('convocation');
    this.degreeCodeSelect = page.getByTestId('degreeCode');
    this.majorSelect = page.getByTestId('major');
    this.submitButton = this.form.locator('button[name="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.yearSelect);
    if ((await this.degreeCodeSelect.locator('option').count()) > 1) {
      await this.selectFirstValidOption(this.degreeCodeSelect);
    }
    return this.submitAndAwaitPost(this.submitButton);
  }
}
