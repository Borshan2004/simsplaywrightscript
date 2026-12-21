import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ProbationManagementPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly probationForm: Locator;
  readonly semesterSelect: Locator;
  readonly allowedStudentInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.probation);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.probationForm = page.getByTestId('resForm');
    // TODO(test-id): missing id/data-testid on semesterCode select and Search submit button in SIMS Probation Management
    this.semesterSelect = this.probationForm.locator('select[name="semesterCode"]');
    this.allowedStudentInput = page.getByTestId('allowedStudent');
    this.searchButton = this.probationForm.locator('input[type="Submit"], input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.probationForm.waitFor({ state: 'visible' });
  }

  async searchProbation(studentId: string): Promise<string> {
    let semester = '';
    if (await this.semesterSelect.isEnabled()) {
      semester = await this.selectFirstValidOption(this.semesterSelect);
    }
    await this.allowedStudentInput.fill(studentId);
    await this.searchButton.click({ timeout: 60_000 });
    return semester;
  }
}
