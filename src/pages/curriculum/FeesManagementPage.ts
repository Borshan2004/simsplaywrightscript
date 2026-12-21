import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FeesManagementPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly feesTable: Locator;

  constructor(page: Page) {
    super(page, ROUTES.feesManagement);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.feesTable = page.getByTestId('roomsdept');
  }

  async waitForReady(): Promise<void> {
    await this.feesTable.waitFor({ state: 'visible' });
  }
}
