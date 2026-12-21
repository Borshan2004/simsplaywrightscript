import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class YearWiseSerialReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly yearSelect: Locator;
  readonly convocationSelect: Locator;
  readonly dataTable: Locator;

  constructor(page: Page) {
    super(page, ROUTES.yearWiseSerialReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.yearSelect = page.getByTestId('year');
    this.convocationSelect = page.getByTestId('convocation');
    this.dataTable = page.getByTestId('dataTable');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
