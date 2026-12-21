import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ViewLibraryDefaultersPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly navMenu: Locator;
  readonly mainContainer: Locator;
  readonly defaultersTable: Locator;
  readonly firstRow: Locator;

  constructor(page: Page) {
    super(page, ROUTES.viewLibraryDefaulters);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.navMenu = page.getByTestId('navmenu');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Library Defaulters table in SIMS
    this.defaultersTable = this.mainContainer.locator('table');
    this.firstRow = this.defaultersTable.locator('tbody tr').first();
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.navMenu.waitFor({ state: 'visible' });
  }
}
