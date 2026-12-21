import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class UsersPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly resultsContainer: Locator;
  readonly userNameInput: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly closeDetailedSearchButton: Locator;
  readonly userTypeSelect: Locator;
  readonly userStatusSelect: Locator;
  readonly orderBySelect: Locator;
  readonly sortOrderSelect: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.users);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.userNameInput = page.getByTestId('userName');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.closeDetailedSearchButton = page.getByTestId('closeExtra');
    this.userTypeSelect = page.getByTestId('userType');
    this.userStatusSelect = page.getByTestId('userStatus');
    this.orderBySelect = page.getByTestId('orderBy');
    this.sortOrderSelect = page.getByTestId('sortOrder');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }

  async searchByUsername(
    username: string,
    orderBy = 'userName',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<void> {
    await this.openDetailedSearchButton.click();
    await this.orderBySelect.selectOption(orderBy);
    await this.sortOrderSelect.selectOption(sortOrder);
    await this.userNameInput.fill(username);
    await this.searchButton.click();
  }
}
