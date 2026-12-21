import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FinancialAidReportPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly semesterSelect: Locator;
  readonly viewButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.financialAidReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterSelect = page.getByTestId('semesterID');
    // TODO(test-id): missing id/data-testid on View button in SIMS Financial Aid Report
    this.viewButton = this.mainContainer.locator('input[onclick*="viewslip"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async viewReportForFirstSemester(): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.viewButton.click();
    return semester;
  }
}
