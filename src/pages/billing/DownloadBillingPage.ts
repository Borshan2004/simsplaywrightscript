import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DownloadBillingPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly downloadForm: Locator;
  readonly semesterSelect: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly gradeCheckbox: Locator;
  readonly downloadButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.downloadBilling);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.downloadForm = page.getByTestId('frmgrd');
    // TODO(test-id): missing id/data-testid on semester select and Download Excel submit button in SIMS
    this.semesterSelect = this.downloadForm.locator('select[name="semester"]');
    this.startDateInput = page.getByTestId('startdate');
    this.endDateInput = page.getByTestId('enddate');
    this.gradeCheckbox = page.getByTestId('grade');
    this.downloadButton = this.downloadForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.downloadForm.waitFor({ state: 'visible' });
  }

  async submitBillingDownload(startDate: string, endDate: string): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.startDateInput.fill(startDate);
    await this.endDateInput.fill(endDate);
    await this.gradeCheckbox.check();
    await this.downloadButton.click();
    return semester;
  }
}
