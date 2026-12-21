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
  // TODO(test-id): missing id/data-testid on Show button in SIMS.
  readonly showReportButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.yearWiseSerialReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.yearSelect = page.getByTestId('year');
    this.convocationSelect = page.getByTestId('convocation');
    this.dataTable = page.getByTestId('dataTable');
    this.showReportButton = this.mainContainer.locator('button[onclick*="getYearWiseSerial"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.yearSelect);
    const [response] = await Promise.all([
      this.page.waitForResponse((res) => /getYearWiseSerial/i.test(res.url()), { timeout: 60_000 }),
      this.showReportButton.click({ timeout: 60_000 }),
    ]);
    return response.status();
  }
}
