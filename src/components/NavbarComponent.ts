import { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class NavbarComponent extends BaseComponent {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly dashboardLink: Locator;
  readonly advisingLink: Locator;
  readonly userMenuButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page, rootTestId = 'navbar-root') {
    super(page, rootTestId);
    this.dashboardLink = this.root.getByTestId('navbar-dashboard-link');
    this.advisingLink = this.root.getByTestId('navbar-advising-link');
    this.userMenuButton = this.root.getByTestId('navbar-user-menu-btn');
    this.logoutButton = this.root.getByTestId('navbar-logout-btn');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async openDashboard(): Promise<void> {
    await this.dashboardLink.click();
  }

  async openAdvising(): Promise<void> {
    await this.advisingLink.click();
  }

  async logout(): Promise<void> {
    if (await this.userMenuButton.isVisible()) {
      await this.userMenuButton.click();
    }
    await this.logoutButton.click();
  }
}
