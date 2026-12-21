import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ViewLibraryDefaultersPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly navMenu: Locator;

  constructor(page: Page) {
    super(page, ROUTES.viewLibraryDefaulters);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.navMenu = page.getByTestId('navmenu');
  }

  async waitForReady(): Promise<void> {
    await this.navMenu.waitFor({ state: 'visible' });
  }
}
