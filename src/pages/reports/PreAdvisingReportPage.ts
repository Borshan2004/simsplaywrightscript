import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PreAdvisingReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly semesterSelect: Locator;
  readonly departmentSelect: Locator;
  // TODO(test-id): missing id/data-testid on Show Report button in SIMS.
  readonly showReportButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.preAdvisingReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.semesterSelect = page.getByTestId('semester');
    this.departmentSelect = page.getByTestId('department');
    this.showReportButton = this.frmConfigForm.locator('input[onclick*="getReport"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<void> {
    await this.selectFirstValidOption(this.semesterSelect);
    await this.selectFirstValidOption(this.departmentSelect);
    await Promise.all([
      this.page.waitForURL(/\/report\/getpreadvisingreport/i, { timeout: 60_000 }),
      this.showReportButton.click({ timeout: 60_000 }),
    ]);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 60_000 });
  }
}
