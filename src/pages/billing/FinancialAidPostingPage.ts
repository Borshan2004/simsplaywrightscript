import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ROUTES } from '@config/routes';

export class FinancialAidPostingPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;
  readonly postingTable: TableComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly semesterSelect: Locator;
  readonly submitButton: Locator;
  readonly tableWrapper: Locator;
  readonly checkAllCheckbox: Locator;
  readonly proceedButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.financialAidPosting);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.postingTable = new TableComponent(page, 't01');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterSelect = page.getByTestId('semester');
    // TODO(test-id): missing id/data-testid on submit and Proceed buttons in SIMS Financial Aid Posting
    this.submitButton = this.mainContainer.locator('input[name="submit"]');
    this.tableWrapper = page.getByTestId('t01_wrapper');
    this.checkAllCheckbox = page.getByTestId('checkAll');
    this.proceedButton = this.mainContainer.locator('input[onclick*="confirmation"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async loadSemesterPostingList(): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.submitButton.click();
    return semester;
  }
}
