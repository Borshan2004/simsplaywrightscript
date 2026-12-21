import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class RoomsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly resultsContainer: Locator;
  readonly roomCodeSelect: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly closeDetailedSearchButton: Locator;
  readonly multimediaSelect: Locator;
  readonly orderBySelect: Locator;
  readonly sortOrderSelect: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.rooms);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.roomCodeSelect = page.getByTestId('roomCode');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.closeDetailedSearchButton = page.getByTestId('closeExtra');
    this.multimediaSelect = page.getByTestId('hasMultimediaProjector');
    this.orderBySelect = page.getByTestId('orderBy');
    this.sortOrderSelect = page.getByTestId('sortOrder');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }

  async searchRoomsWithMultimedia(
    multimedia: 'Yes' | 'No' = 'Yes',
    orderBy = 'roomCode',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<void> {
    await this.openDetailedSearchButton.click();
    await this.multimediaSelect.selectOption(multimedia);
    await this.orderBySelect.selectOption(orderBy);
    await this.sortOrderSelect.selectOption(sortOrder);
    await this.searchButton.click();
  }
}
