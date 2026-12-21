import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AdvisingUsersPrivilegePage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly userForm: Locator;
  readonly userTypeSelect: Locator;
  readonly maxCourseInput: Locator;
  readonly maxCreditInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advisingUsersPrivilege);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.userForm = page.getByTestId('userForm');
    this.userTypeSelect = page.getByTestId('userType');
    this.maxCourseInput = page.getByTestId('maxCourse');
    this.maxCreditInput = page.getByTestId('maxCredit');
    this.submitButton = page.getByTestId('inputButton');
  }

  async waitForReady(): Promise<void> {
    await this.userForm.waitFor({ state: 'visible' });
  }
}
