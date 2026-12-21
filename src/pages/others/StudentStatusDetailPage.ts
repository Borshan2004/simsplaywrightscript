import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentStatusDetailPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly statusForm: Locator;
  readonly studentIdInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.studentStatusDetail);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.statusForm = page.getByTestId('frmbill');
    this.studentIdInput = page.getByTestId('studentID');
  }

  async waitForReady(): Promise<void> {
    await this.statusForm.waitFor({ state: 'visible' });
  }
}
