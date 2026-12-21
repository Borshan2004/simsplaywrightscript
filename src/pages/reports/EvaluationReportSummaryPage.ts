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
  // TODO(test-id): missing id/data-testid on Evaluation Summary form in SIMS.
  readonly reportForm: Locator;
  // TODO(test-id): missing id/data-testid on Show button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.evaluationReportSummary);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.fromSemesterSelect = page.getByTestId('fromSemester');
    this.toSemesterSelect = page.getByTestId('toSemester');
    this.facultyCodeSelect = page.getByTestId('facultyCode');
    this.reportForm = this.mainContainer.locator(
      'form[action*="getFacultyEvaluationReportSummary"]',
    );
    this.submitButton = this.reportForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(): Promise<number> {
    await this.selectFirstValidOption(this.fromSemesterSelect);
    await this.selectFirstValidOption(this.toSemesterSelect);
    await this.selectFirstValidOption(this.facultyCodeSelect);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
