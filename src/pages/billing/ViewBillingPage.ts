import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ViewBillingPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly billingForm: Locator;
  readonly studentIdInput: Locator;
  readonly semesterSelect: Locator;
  readonly viewButton: Locator;
  readonly editButton: Locator;
  readonly viewDetailsButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.viewBilling);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.billingForm = page.getByTestId('frmbill');
    this.studentIdInput = page.getByTestId('studentID');
    // TODO(test-id): missing id/data-testid on semesterID select and action buttons in SIMS View Billing
    this.semesterSelect = this.billingForm.locator('select[name="semesterID"]');
    this.viewButton = this.billingForm.locator('input[type="submit"]:not([onclick])');
    this.editButton = this.billingForm.locator('input[onclick*="gotoedit"]');
    this.viewDetailsButton = this.billingForm.locator('input[onclick*="gotoprint"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.billingForm.waitFor({ state: 'visible' });
  }

  async viewStudentBilling(studentId: string): Promise<string> {
    await this.studentIdInput.fill(studentId);
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.viewButton.click({ timeout: 60_000 });
    return semester;
  }
}
