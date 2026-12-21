import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewSectionPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly sectionTable: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addSection);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.sectionTable = page.getByTestId('re_table');
    this.addButton = page.getByTestId('btn1');
  }

  async waitForReady(): Promise<void> {
    await this.sectionTable.waitFor({ state: 'visible' });
  }
}
