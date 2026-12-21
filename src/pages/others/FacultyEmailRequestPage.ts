import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FacultyEmailRequestPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly requestTable: Locator;

  constructor(page: Page) {
    super(page, ROUTES.facultyEmailRequest);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.requestTable = page.getByTestId('categoryTable');
  }

  async waitForReady(): Promise<void> {
    await this.requestTable.waitFor({ state: 'visible' });
  }
}
