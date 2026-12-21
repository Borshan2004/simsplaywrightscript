import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DownloadBillingPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly downloadForm: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly gradeCheckbox: Locator;

  constructor(page: Page) {
    super(page, ROUTES.downloadBilling);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.downloadForm = page.getByTestId('frmgrd');
    this.startDateInput = page.getByTestId('startdate');
    this.endDateInput = page.getByTestId('enddate');
    this.gradeCheckbox = page.getByTestId('grade');
  }

  async waitForReady(): Promise<void> {
    await this.downloadForm.waitFor({ state: 'visible' });
  }
}
