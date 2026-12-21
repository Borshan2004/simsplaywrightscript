import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewDepartmentsPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly departmentFormContainer: Locator;
  readonly departmentCodeInput: Locator;
  readonly departmentNameInput: Locator;
  readonly departmentSalutationInput: Locator;
  readonly departmentChairEmailInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addDepartment);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.departmentFormContainer = page.getByTestId('departmentForm');
    this.departmentCodeInput = page.getByTestId('departmentCode');
    this.departmentNameInput = page.getByTestId('departmentName');
    this.departmentSalutationInput = page.getByTestId('departmentSalutation');
    this.departmentChairEmailInput = page.getByTestId('departmentChairEmail');
  }

  async waitForReady(): Promise<void> {
    await this.departmentFormContainer.waitFor({ state: 'visible' });
  }
}
