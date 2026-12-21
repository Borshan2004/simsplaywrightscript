import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class UsersPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly resultsContainer: Locator;
  readonly userNameInput: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.users);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.userNameInput = page.getByTestId('userName');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }
}
