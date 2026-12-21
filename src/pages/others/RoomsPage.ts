import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class RoomsPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly resultsContainer: Locator;
  readonly roomCodeSelect: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.rooms);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.roomCodeSelect = page.getByTestId('roomCode');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }
}
