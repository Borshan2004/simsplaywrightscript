import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ForeignStudentReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly visaStatusSelect: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly foreignstudentreporttable: Locator;
  // TODO(test-id): missing id/data-testid on Show Report button in SIMS.
  readonly showReportButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.foreignStudentReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.visaStatusSelect = page.getByTestId('visa_status');
    this.fromDateInput = page.getByTestId('from_date');
    this.toDateInput = page.getByTestId('to_date');
    this.foreignstudentreporttable = page.getByTestId('foreignstudentreporttable');
    this.showReportButton = this.frmConfigForm.locator('input[onclick*="getForeignStudentReport"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.visaStatusSelect);
    const [response] = await Promise.all([
      this.page.waitForResponse((res) => /foreignstudent/i.test(res.url()), { timeout: 60_000 }),
      this.showReportButton.click({ timeout: 60_000 }),
    ]);
    return response.status();
  }
}
