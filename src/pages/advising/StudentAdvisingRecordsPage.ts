import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentAdvisingRecordsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly advisingForm: Locator;
  readonly studentIdInput: Locator;
  readonly semesterSelect: Locator;
  readonly viewButton: Locator;
  readonly editButton: Locator;
  readonly historyButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advising);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.advisingForm = page.getByTestId('frmAdvising');
    this.studentIdInput = page.getByTestId('studentID');
    // TODO(test-id): missing id/data-testid on semesterID select and action buttons in SIMS Student Advising Records
    this.semesterSelect = this.advisingForm.locator('select[name="semesterID"]');
    this.viewButton = this.advisingForm.locator('input[type="submit"]');
    this.editButton = this.advisingForm.locator('input[onclick*="editAdvising"]');
    this.historyButton = this.advisingForm.locator('input[onclick*="viewhistory"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.advisingForm.waitFor({ state: 'visible' });
  }

  async searchAdvisingRecords(studentId: string): Promise<string> {
    await this.studentIdInput.fill(studentId);
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.viewButton.click();
    return semester;
  }
}
