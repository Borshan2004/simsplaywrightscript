import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DepartmentwiseRoomAllocationPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;

  constructor(page: Page) {
    super(page, ROUTES.departmentwiseRoomAllocation);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
  }

  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
