import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ChangeReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly dataTable: Locator;
  readonly tableWrapper: Locator;
  // TODO(test-id): missing id/data-testid on DataTable page length select in SIMS.
  readonly lengthSelect: Locator;
  // TODO(test-id): missing id/data-testid on DataTable search input in SIMS.
  readonly searchInput: Locator;
  // TODO(test-id): missing id/data-testid on Print button in SIMS.
  readonly printButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.changeReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.dataTable = page.getByTestId('dataTable');
    this.tableWrapper = page.getByTestId('dataTable_wrapper');
    this.lengthSelect = this.tableWrapper.locator('select[name="dataTable_length"]');
    this.searchInput = page.getByTestId('dataTable_filter').locator('input[type="search"]');
    this.printButton = this.mainContainer.locator('input[onclick*="printReport"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async filterTable(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }
}
