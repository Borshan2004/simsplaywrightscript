import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ROUTES } from '@config/routes';

export class CoursesPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly resultsTable: TableComponent;
  readonly resultsContainer: Locator;
  readonly courseCodeSelect: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.courses);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsTable = new TableComponent(page, 'flexGrid');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.courseCodeSelect = page.getByTestId('courseCode');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }
}
