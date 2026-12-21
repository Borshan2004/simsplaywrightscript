import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PendingRegistrationPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly registerForm: Locator;
  readonly semesterSelect: Locator;
  readonly batchSelect: Locator;
  readonly programSelect: Locator;
  readonly selectAllCheckbox: Locator;
  readonly selectAllLateCheckbox: Locator;

  constructor(page: Page) {
    super(page, ROUTES.pendingRegistration);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.registerForm = page.getByTestId('frmRegister');
    this.semesterSelect = page.getByTestId('semester');
    this.batchSelect = page.getByTestId('batch');
    this.programSelect = page.getByTestId('prog');
    this.selectAllCheckbox = page.getByTestId('selall');
    this.selectAllLateCheckbox = page.getByTestId('selalllate');
  }

  async waitForReady(): Promise<void> {
    await this.registerForm.waitFor({ state: 'visible' });
  }
}
