import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentStatusDetailPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly statusForm: Locator;
  readonly studentIdInput: Locator;
  readonly semesterSelect: Locator;
  readonly viewButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.studentStatusDetail);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.statusForm = page.getByTestId('frmbill');
    this.studentIdInput = page.getByTestId('studentID');
    // TODO(test-id): missing id/data-testid on semesterID select and View submit button in SIMS
    this.semesterSelect = this.statusForm.locator('select[name="semesterID"]');
    this.viewButton = this.statusForm.locator('input[type="submit"]:not([onclick])');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.statusForm.waitFor({ state: 'visible' });
  }

  async viewStudentStatus(studentId: string): Promise<string> {
    await this.studentIdInput.fill(studentId);
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.viewButton.click();
    return semester;
  }
}
