import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ROUTES } from '@config/routes';

export class DegreesPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly resultsTable: TableComponent;
  readonly resultsContainer: Locator;
  readonly degreeCodeInput: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.degrees);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsTable = new TableComponent(page, 'flexGrid');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.degreeCodeInput = page.getByTestId('degreeCode');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }
}
