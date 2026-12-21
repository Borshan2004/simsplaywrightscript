import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddFacultyPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly facultyForm: Locator;
  readonly facultyTitleSelect: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly departmentSelect: Locator;
  readonly statusSelect: Locator;
  readonly semesterSelect: Locator;
  readonly facultyNumberInput: Locator;
  readonly initialInput: Locator;
  readonly rankSelect: Locator;
  readonly genderMaleRadio: Locator;
  readonly facultyPhoneInput: Locator;
  readonly facultyEmailInput: Locator;
  readonly nsuEmailInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addFaculty);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.facultyForm = page.getByTestId('newFaculty');
    // TODO(test-id): missing id/data-testid on title, gender, phone, and email inputs in SIMS Add Faculty
    this.facultyTitleSelect = this.facultyForm.locator('select[name="facultyTitle"]');
    this.firstNameInput = page.getByTestId('facultyFirstName');
    this.middleNameInput = page.getByTestId('facultyMiddleName');
    this.lastNameInput = page.getByTestId('facultyLastName');
    this.departmentSelect = page.getByTestId('departmentCode');
    this.statusSelect = page.getByTestId('status');
    this.semesterSelect = page.getByTestId('semesterCode');
    this.facultyNumberInput = page.getByTestId('fNumber');
    this.initialInput = page.getByTestId('initial');
    this.rankSelect = page.getByTestId('facultyRank');
    this.genderMaleRadio = this.facultyForm.locator('input[name="facultyGender"][value="Male"]');
    this.facultyPhoneInput = this.facultyForm.locator('input[name="facultyPhone"]');
    this.facultyEmailInput = this.facultyForm.locator('input[name="faculltyEmail"]');
    this.nsuEmailInput = this.facultyForm.locator('input[name="nsuEmail"]');
    this.submitButton = page.getByTestId('sbmt');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.firstNameInput.waitFor({ state: 'visible' });
  }

  async fillFacultyDraft(
    firstName: string,
    lastName: string,
    initial: string,
    phone: string,
    email: string,
  ): Promise<{ department: string; status: string; rank: string }> {
    await this.selectFirstValidOption(this.facultyTitleSelect);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    const department = await this.selectFirstValidOption(this.departmentSelect);
    const status = await this.selectFirstValidOption(this.statusSelect);
    await this.selectFirstValidOption(this.semesterSelect);
    await this.initialInput.fill(initial);
    const rank = await this.selectFirstValidOption(this.rankSelect);
    await this.genderMaleRadio.check();
    await this.facultyPhoneInput.fill(phone);
    await this.facultyEmailInput.fill(email);
    await this.nsuEmailInput.fill(email);
    return { department, status, rank };
  }
}
