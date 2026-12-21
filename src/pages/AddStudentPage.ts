import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';
import { TIMEOUTS } from '@config/timeouts';
import { NewStudentInput } from '@data/factories/student.factory';

// Minimal valid 1x1 PNG buffer for the required student photo input.
const SAMPLE_AVATAR_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
  'base64',
);

export class AddStudentPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly photoFileInput: Locator;
  readonly uploadPhotoButton: Locator;
  readonly studentNumberInput: Locator;
  readonly studentStatusSelect: Locator;
  readonly studentDepartmentSelect: Locator;
  readonly studentInitialSelect: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly birthDateSelect: Locator;
  readonly birthMonthSelect: Locator;
  readonly birthYearSelect: Locator;
  readonly degreeEnrolledSelect: Locator;
  readonly entryYearSelect: Locator;
  readonly entryTermSelect: Locator;
  readonly personalEmailInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly currentStatusSelect: Locator;
  readonly maritalStatusSelect: Locator;
  readonly bloodGroupSelect: Locator;
  readonly sexMaleRadio: Locator;
  readonly sexFemaleRadio: Locator;
  readonly citizenshipInput: Locator;
  readonly mailingAddressTextarea: Locator;
  readonly fatherNameInput: Locator;
  readonly motherNameInput: Locator;
  readonly parentPhoneInput: Locator;
  readonly parentEmailInput: Locator;
  readonly parentAddressTextarea: Locator;
  readonly backButton: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addStudent);
    this.navbar = new NavbarComponent(page, 'navbar');

    this.photoFileInput = page.getByTestId('fileToUpload');
    this.uploadPhotoButton = page.getByTestId('buttonUpload');
    this.studentNumberInput = page.getByTestId('studentNumber');
    this.studentStatusSelect = page.getByTestId('studentStatus');
    this.studentDepartmentSelect = page.getByTestId('studentDepartment');
    this.studentInitialSelect = page.getByTestId('studentInitial');
    this.firstNameInput = page.getByTestId('studentFirstName');
    this.middleNameInput = page.getByTestId('studentMiddleName');
    this.lastNameInput = page.getByTestId('studentLastName');
    this.birthDateSelect = page.getByTestId('birthDate');
    this.birthMonthSelect = page.getByTestId('birthMonth');
    this.birthYearSelect = page.getByTestId('birthYear');
    this.degreeEnrolledSelect = page.getByTestId('degreeEnrolled');
    this.entryYearSelect = page.getByTestId('entryYear');
    this.entryTermSelect = page.getByTestId('entryTerm');
    this.personalEmailInput = page.getByTestId('personalEmail');
    this.mobileNumberInput = page.getByTestId('mobileNumber');
    this.currentStatusSelect = page.getByTestId('currentStatus');
    this.maritalStatusSelect = page.getByTestId('maritalStatus');
    this.bloodGroupSelect = page.getByTestId('bloodGroup');
    this.sexMaleRadio = page.getByTestId('sexMale');
    this.sexFemaleRadio = page.getByTestId('sexFemale');
    this.citizenshipInput = page.getByTestId('citizenship');
    this.mailingAddressTextarea = page.getByTestId('studentMailingAddress');
    this.fatherNameInput = page.getByTestId('fatherName');
    this.motherNameInput = page.getByTestId('motherName');
    this.parentPhoneInput = page.getByTestId('parentPhone');
    this.parentEmailInput = page.getByTestId('parentEmail');
    this.parentAddressTextarea = page.getByTestId('parentAddress');
    this.backButton = page.getByTestId('backButtonStudent');
    this.submitButton = page.getByTestId('SubmitButtonStudent');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.studentNumberInput.waitFor({ state: 'visible' });
  }

  async attachSamplePhoto(): Promise<void> {
    await this.photoFileInput.setInputFiles({
      name: 'student-avatar.png',
      mimeType: 'image/png',
      buffer: SAMPLE_AVATAR_PNG,
    });
  }

  async fillStudentForm(data: NewStudentInput): Promise<void> {
    await this.attachSamplePhoto();
    await this.studentNumberInput.fill(data.studentNumber);
    await this.studentStatusSelect.selectOption(data.studentStatus);
    await this.studentDepartmentSelect.selectOption(data.studentDepartment);
    await this.studentInitialSelect.selectOption(data.studentInitial);
    await this.firstNameInput.fill(data.firstName);
    await this.middleNameInput.fill(data.middleName);
    await this.lastNameInput.fill(data.lastName);
    await this.birthDateSelect.selectOption(data.birthDate);
    await this.birthMonthSelect.selectOption(data.birthMonth);
    await this.birthYearSelect.selectOption(data.birthYear);
    await this.degreeEnrolledSelect.selectOption(data.degreeEnrolled);
    await this.entryYearSelect.selectOption(data.entryYear);
    await this.entryTermSelect.selectOption(data.entryTerm);
    await this.personalEmailInput.fill(data.personalEmail);
    await this.mobileNumberInput.fill(data.mobileNumber);
    await this.currentStatusSelect.selectOption(data.currentStatus);
    await this.maritalStatusSelect.selectOption(data.maritalStatus);
    await this.bloodGroupSelect.selectOption(data.bloodGroup);

    if (data.sex === 'M') {
      await this.sexMaleRadio.check();
    } else {
      await this.sexFemaleRadio.check();
    }

    if (await this.citizenshipInput.isEnabled()) {
      await this.citizenshipInput.fill(data.citizenship);
    }
    await this.mailingAddressTextarea.fill(data.mailingAddress);
    await this.fatherNameInput.fill(data.fatherName);
    await this.motherNameInput.fill(data.motherName);
    await this.parentPhoneInput.fill(data.parentPhone);
    await this.parentEmailInput.fill(data.parentEmail);
    await this.parentAddressTextarea.fill(data.parentAddress);
  }

  async submit(): Promise<void> {
    await this.submitButton.click({ timeout: TIMEOUTS.long * 2 });
  }
}
