import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ImportUserEmailPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly importForm: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importUserEmail);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.importForm = page.getByTestId('frmConfig');
  }

  async waitForReady(): Promise<void> {
    await this.importForm.waitFor({ state: 'visible' });
  }
}
