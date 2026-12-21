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

  constructor(page: Page) {
    super(page, ROUTES.degreeApplicationWebsiteReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.form = page.getByTestId('form');
    this.yearSelect = page.getByTestId('year');
    this.convocationSelect = page.getByTestId('convocation');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
