import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentAdvisingRecordsPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly advisingForm: Locator;
  readonly studentIdInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advising);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.advisingForm = page.getByTestId('frmAdvising');
    this.studentIdInput = page.getByTestId('studentID');
  }

  async waitForReady(): Promise<void> {
    await this.advisingForm.waitFor({ state: 'visible' });
  }
}
