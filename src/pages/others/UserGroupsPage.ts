import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class UserGroupsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly navMenu: Locator;
  readonly mainContainer: Locator;
  readonly newRoleLink: Locator;
  readonly editRoleLinks: Locator;

  constructor(page: Page) {
    super(page, ROUTES.userGroups);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.navMenu = page.getByTestId('navmenu');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on New Role and Edit Role links in SIMS User Groups
    this.newRoleLink = this.mainContainer.locator('a[href$="/user/editrole/"]');
    this.editRoleLinks = this.mainContainer.locator('a[href*="/user/editrole//"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.navMenu.waitFor({ state: 'visible' });
  }

  async openNewRole(): Promise<void> {
    await this.newRoleLink.click();
  }
}
