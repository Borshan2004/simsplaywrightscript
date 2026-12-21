import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddFacultyPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly departmentSelect: Locator;
  readonly facultyNumberInput: Locator;
  readonly initialInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addFaculty);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.firstNameInput = page.getByTestId('facultyFirstName');
    this.middleNameInput = page.getByTestId('facultyMiddleName');
    this.lastNameInput = page.getByTestId('facultyLastName');
    this.departmentSelect = page.getByTestId('departmentCode');
    this.facultyNumberInput = page.getByTestId('fNumber');
    this.initialInput = page.getByTestId('initial');
    this.submitButton = page.getByTestId('sbmt');
  }

  async waitForReady(): Promise<void> {
    await this.firstNameInput.waitFor({ state: 'visible' });
  }
}
