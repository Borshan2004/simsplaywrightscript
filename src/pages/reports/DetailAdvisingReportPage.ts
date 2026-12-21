import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DetailAdvisingReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly batchSelect: Locator;
  readonly departmentSelect: Locator;
  readonly semesterSelect: Locator;
  readonly startdateInput: Locator;
  readonly enddateInput: Locator;
  // TODO(test-id): missing id/data-testid on Submit button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.detailAdvisingReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.batchSelect = page.getByTestId('batch');
    this.departmentSelect = page.getByTestId('department');
    this.semesterSelect = page.getByTestId('semester');
    this.startdateInput = page.getByTestId('startdate');
    this.enddateInput = page.getByTestId('enddate');
    this.submitButton = this.frmConfigForm.locator(
      'input[type="submit"]:not([name="ExcelExport"])',
    );
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.batchSelect);
    await this.selectFirstValidOption(this.departmentSelect);
    await this.selectFirstValidOption(this.semesterSelect);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
