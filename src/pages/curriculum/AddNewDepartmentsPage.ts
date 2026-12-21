import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewDepartmentsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly departmentFormContainer: Locator;
  readonly departmentCodeInput: Locator;
  readonly departmentNameInput: Locator;
  readonly departmentSalutationInput: Locator;
  readonly departmentChairEmailInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addDepartment);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.departmentFormContainer = page.getByTestId('departmentForm');
    this.departmentCodeInput = page.getByTestId('departmentCode');
    this.departmentNameInput = page.getByTestId('departmentName');
    this.departmentSalutationInput = page.getByTestId('departmentSalutation');
    this.departmentChairEmailInput = page.getByTestId('departmentChairEmail');
    // TODO(test-id): missing id/data-testid on Save submit button in SIMS Add New Departments
    this.saveButton = this.departmentFormContainer.locator('input[name="save"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.departmentFormContainer.waitFor({ state: 'visible' });
  }

  async fillDepartmentDraft(
    code: string,
    name: string,
    salutation: string,
    chairEmail: string,
  ): Promise<void> {
    await this.departmentCodeInput.fill(code);
    await this.departmentNameInput.fill(name);
    await this.departmentSalutationInput.fill(salutation);
    await this.departmentChairEmailInput.fill(chairEmail);
  }
}
