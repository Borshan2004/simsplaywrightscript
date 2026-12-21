import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class EvaluationReportSummaryPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly fromSemesterSelect: Locator;
  readonly toSemesterSelect: Locator;
  readonly facultyCodeSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.evaluationReportSummary);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.fromSemesterSelect = page.getByTestId('fromSemester');
    this.toSemesterSelect = page.getByTestId('toSemester');
    this.facultyCodeSelect = page.getByTestId('facultyCode');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
