import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ImportStudentFromAdmissionServerPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly importForm: Locator;
  readonly studentNumberInput: Locator;
  readonly importTypeSelect: Locator;
  readonly semesterCodeInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importStudentFromAdmissionServer);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on admission import form controls in SIMS
    this.importForm = this.mainContainer.locator('form[action*="imageFromAdmission"]');
    this.studentNumberInput = this.importForm.locator('input[name="studentNumber"]');
    this.importTypeSelect = page.getByTestId('type');
    this.semesterCodeInput = this.importForm.locator('input[name="semesterCode"]');
    this.submitButton = this.importForm.locator('input[name="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.importTypeSelect.waitFor({ state: 'visible' });
  }

  async fillImportRequest(
    studentNumber: string,
    importType: string,
    semesterCode: string,
  ): Promise<void> {
    await this.studentNumberInput.fill(studentNumber);
    await this.importTypeSelect.selectOption(importType);
    await this.semesterCodeInput.fill(semesterCode);
  }
}
