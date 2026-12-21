import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ParentAddressLabelPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.parentAddressLabel);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
  }

  async waitForReady(): Promise<void> {
    await this.startIdInput.waitFor({ state: 'visible' });
  }
}
