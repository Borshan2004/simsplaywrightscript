import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ProbationManagementPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly probationForm: Locator;
  readonly allowedStudentInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.probation);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.probationForm = page.getByTestId('resForm');
    this.allowedStudentInput = page.getByTestId('allowedStudent');
  }

  async waitForReady(): Promise<void> {
    await this.probationForm.waitFor({ state: 'visible' });
  }
}
