import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ViewBillingPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly billingForm: Locator;
  readonly studentIdInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.viewBilling);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.billingForm = page.getByTestId('frmbill');
    this.studentIdInput = page.getByTestId('studentID');
  }

  async waitForReady(): Promise<void> {
    await this.billingForm.waitFor({ state: 'visible' });
  }
}
