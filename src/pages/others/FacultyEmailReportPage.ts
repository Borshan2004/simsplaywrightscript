import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FacultyEmailReportPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly tableWrapper: Locator;
  readonly reportTable: Locator;
  readonly lengthSelect: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.facultyEmailReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.tableWrapper = page.getByTestId('dataTable_wrapper');
    this.reportTable = page.getByTestId('dataTable');
    // TODO(test-id): missing id/data-testid on DataTable length select and search input in SIMS
    this.lengthSelect = this.tableWrapper.locator('select[name="dataTable_length"]');
    this.searchInput = page.getByTestId('dataTable_filter').locator('input[type="search"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.tableWrapper.waitFor({ state: 'visible' });
  }

  async filterReport(pageSize: string, term: string): Promise<void> {
    await this.lengthSelect.selectOption(pageSize);
    await this.searchInput.fill(term);
  }
}
