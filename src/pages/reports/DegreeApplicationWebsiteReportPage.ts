import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DegreeApplicationWebsiteReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly form: Locator;
  readonly yearSelect: Locator;
  readonly convocationSelect: Locator;
  // TODO(test-id): missing id/data-testid on degreeName select in SIMS.
  readonly degreeNameSelect: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.degreeApplicationWebsiteReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.form = page.getByTestId('form');
    this.yearSelect = page.getByTestId('year');
    this.convocationSelect = page.getByTestId('convocation');
    this.degreeNameSelect = this.form.locator('select[name="degreeName"]');
    this.submitButton = this.form.locator('input[type="submit"]:not([name="websiteReport"])');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async submitApplicationReport(): Promise<Page> {
    await this.selectFirstValidOption(this.yearSelect);
    await this.selectFirstValidOption(this.degreeNameSelect);
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup', { timeout: 60_000 }),
      this.submitButton.click({ timeout: 60_000 }),
    ]);
    await popup.waitForLoadState('domcontentloaded', { timeout: 60_000 });
    return popup;
  }
}
