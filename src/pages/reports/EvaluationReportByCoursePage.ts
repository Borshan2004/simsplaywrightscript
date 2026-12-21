import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class EvaluationReportByCoursePage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly semesterSelect: Locator;
  readonly departmentSelect: Locator;
  readonly courseCodeSelect: Locator;
  // TODO(test-id): missing id/data-testid on section input in SIMS.
  readonly sectionInput: Locator;
  // TODO(test-id): missing id/data-testid on Show button in SIMS.
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.evaluationReportByCourse);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterSelect = page.getByTestId('semester');
    this.departmentSelect = page.getByTestId('department');
    this.courseCodeSelect = page.getByTestId('courseCode');
    this.sectionInput = this.mainContainer.locator('input[name="section"]');
    this.submitButton = this.mainContainer.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async generateReport(section = '1'): Promise<number> {
    await this.selectFirstValidOption(this.semesterSelect);
    await this.selectFirstValidOption(this.departmentSelect);
    await this.selectFirstValidOption(this.courseCodeSelect);
    await this.sectionInput.fill(section);
    return this.submitAndAwaitPost(this.submitButton);
  }
}
