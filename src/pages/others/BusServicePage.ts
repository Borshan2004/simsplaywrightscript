import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class BusServicePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly navMenu: Locator;
  readonly mainContainer: Locator;
  readonly routesLink: Locator;
  readonly schedulesLink: Locator;

  constructor(page: Page) {
    super(page, ROUTES.busService);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.navMenu = page.getByTestId('navmenu');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Bus Service navigation links in SIMS
    this.routesLink = this.mainContainer.locator('a[href="routes"]');
    this.schedulesLink = this.mainContainer.locator('a[href="schedules"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.navMenu.waitFor({ state: 'visible' });
  }

  async openRoutes(): Promise<void> {
    await this.routesLink.click();
  }
}
