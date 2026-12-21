import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FinalGradeSubmissionReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly semesterCodeSelect: Locator;
  readonly departmentSelect: Locator;
  readonly typeSelect: Locator;
  // TODO(test-id): missing id/data-testid on Show Report button in SIMS.
  readonly showReportButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.finalGradeSubmissionReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
    this.departmentSelect = page.getByTestId('department');
    this.typeSelect = page.getByTestId('type');
    this.showReportButton = this.mainContainer.locator('input[onclick*="showreport"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<void> {
    await this.selectFirstValidOption(this.semesterCodeSelect);
    await this.selectFirstValidOption(this.departmentSelect);
    await this.selectFirstValidOption(this.typeSelect);
    await Promise.all([
      this.page.waitForURL((url) => /\/report\/finalgrade\/.+/.test(url.pathname), {
        timeout: 60_000,
      }),
      this.showReportButton.click({ timeout: 60_000 }),
    ]);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 60_000 });
  }
}
