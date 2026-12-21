import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ROUTES } from '@config/routes';

export class FinancialAidPostingPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly postingTable: TableComponent;
  readonly mainContainer: Locator;
  readonly semesterSelect: Locator;
  readonly tableWrapper: Locator;
  readonly checkAllCheckbox: Locator;

  constructor(page: Page) {
    super(page, ROUTES.financialAidPosting);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.postingTable = new TableComponent(page, 't01');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterSelect = page.getByTestId('semester');
    this.tableWrapper = page.getByTestId('t01_wrapper');
    this.checkAllCheckbox = page.getByTestId('checkAll');
  }

  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
