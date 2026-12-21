import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AdvisingUsersPrivilegePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly userForm: Locator;
  readonly userTypeSelect: Locator;
  readonly departmentSelect: Locator;
  readonly userStatusActiveRadio: Locator;
  readonly canAdviseYesRadio: Locator;
  readonly canAdviseProbationNoRadio: Locator;
  readonly adviseWithoutPreReqNoRadio: Locator;
  readonly maxCourseInput: Locator;
  readonly maxCreditInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advisingUsersPrivilege);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.userForm = page.getByTestId('userForm');
    this.userTypeSelect = page.getByTestId('userType');
    // TODO(test-id): missing id/data-testid on departmentCode select and privilege radios in SIMS
    this.departmentSelect = this.userForm.locator('select[name="departmentCode"]');
    this.userStatusActiveRadio = this.userForm.locator('input[name="userStatus"][value="Active"]');
    this.canAdviseYesRadio = this.userForm.locator('input[name="canAdvise"][value="Yes"]');
    this.canAdviseProbationNoRadio = this.userForm.locator(
      'input[name="canAdviseProbation"][value="No"]',
    );
    this.adviseWithoutPreReqNoRadio = this.userForm.locator(
      'input[name="adviseCourseWithoutPreReq"][value="No"]',
    );
    this.maxCourseInput = page.getByTestId('maxCourse');
    this.maxCreditInput = page.getByTestId('maxCredit');
    this.submitButton = page.getByTestId('inputButton');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.userForm.waitFor({ state: 'visible' });
  }

  async fillPrivilegeDraft(
    maxCourses: string,
    maxCredits: string,
  ): Promise<{
    userType: string;
    department: string;
  }> {
    const userType = await this.selectFirstValidOption(this.userTypeSelect);
    const department = await this.selectFirstValidOption(this.departmentSelect);
    await this.userStatusActiveRadio.check();
    await this.canAdviseYesRadio.check();
    await this.canAdviseProbationNoRadio.check();
    await this.adviseWithoutPreReqNoRadio.check();
    await this.maxCourseInput.fill(maxCourses);
    await this.maxCreditInput.fill(maxCredits);
    return { userType, department };
  }
}
