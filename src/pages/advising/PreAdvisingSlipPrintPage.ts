import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PreAdvisingSlipPrintPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly advisingForm: Locator;
  readonly studentIdInput: Locator;
  readonly semesterSelect: Locator;
  readonly viewButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.preAdvisingSlipPrint);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.advisingForm = page.getByTestId('frmAdvising');
    this.studentIdInput = page.getByTestId('studentID');
    this.semesterSelect = page.getByTestId('semesterID');
    // TODO(test-id): missing id/data-testid on View button in SIMS Pre-advising Slip Print
    this.viewButton = this.advisingForm.locator('input[onclick*="viewslip"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.advisingForm.waitFor({ state: 'visible' });
  }

  async viewPreAdvisingSlip(studentId: string): Promise<string> {
    await this.studentIdInput.fill(studentId);
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.viewButton.click();
    return semester;
  }
}
