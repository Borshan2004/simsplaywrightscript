import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PreAdvisingSlipPrintPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly advisingForm: Locator;
  readonly studentIdInput: Locator;
  readonly semesterSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.preAdvisingSlipPrint);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.advisingForm = page.getByTestId('frmAdvising');
    this.studentIdInput = page.getByTestId('studentID');
    this.semesterSelect = page.getByTestId('semesterID');
  }

  async waitForReady(): Promise<void> {
    await this.advisingForm.waitFor({ state: 'visible' });
  }
}
