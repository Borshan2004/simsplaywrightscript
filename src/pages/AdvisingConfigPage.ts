import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

/**
 * Page Object for Advising Configuration (`control/config`).
 *
 * Missing test IDs (flagged in specs/07-advising-config.md):
 * - Form inputs (`department[1..3]`, `currentSemester[1..3]`, `nextSemester[1..3]`,
 *   `prevSemester[1..3]`, `studentAdvising[1..3]`, `facultyAdvising[1..3]`,
 *   `finalGradeSubmission[1..3]`, `facultyEvaluation[1..3]`, `advisingMessage[1..3]`)
 *   and the Save submit button lack `id` / `data-testid` attributes on the live DOM.
 */
export class AdvisingConfigPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly configForm: Locator;
  readonly block1DepartmentSelect: Locator;
  readonly block1CurrentSemesterSelect: Locator;
  readonly block1NextSemesterSelect: Locator;
  readonly block1PrevSemesterSelect: Locator;
  readonly block1StudentAdvisingOnRadio: Locator;
  readonly block1FacultyAdvisingOnRadio: Locator;
  readonly block1FinalGradeOffRadio: Locator;
  readonly block1EvaluationOffRadio: Locator;
  readonly block1MessageTextarea: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advisingConfig);
    this.navbar = new NavbarComponent(page, 'navbar');

    this.configForm = page.getByTestId('frmConfig');
    // TODO(test-id): missing id/data-testid on Advising Configuration block inputs and Save button in SIMS
    this.block1DepartmentSelect = this.configForm.locator('select[name="department[1]"]');
    this.block1CurrentSemesterSelect = this.configForm.locator('select[name="currentSemester[1]"]');
    this.block1NextSemesterSelect = this.configForm.locator('select[name="nextSemester[1]"]');
    this.block1PrevSemesterSelect = this.configForm.locator('select[name="prevSemester[1]"]');
    this.block1StudentAdvisingOnRadio = this.configForm.locator(
      'input[name="studentAdvising[1]"][value="On"]',
    );
    this.block1FacultyAdvisingOnRadio = this.configForm.locator(
      'input[name="facultyAdvising[1]"][value="On"]',
    );
    this.block1FinalGradeOffRadio = this.configForm.locator(
      'input[name="finalGradeSubmission[1]"][value="Off"]',
    );
    this.block1EvaluationOffRadio = this.configForm.locator(
      'input[name="facultyEvaluation[1]"][value="Off"]',
    );
    this.block1MessageTextarea = this.configForm.locator('textarea[name="advisingMessage[1]"]');
    this.saveButton = this.configForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.configForm.waitFor({ state: 'visible' });
  }

  async fillBlock1Draft(message: string): Promise<void> {
    await this.selectFirstValidOption(this.block1DepartmentSelect);
    await this.selectFirstValidOption(this.block1CurrentSemesterSelect);
    await this.selectFirstValidOption(this.block1NextSemesterSelect);
    await this.selectFirstValidOption(this.block1PrevSemesterSelect);
    await this.block1StudentAdvisingOnRadio.check();
    await this.block1FacultyAdvisingOnRadio.check();
    await this.block1FinalGradeOffRadio.check();
    await this.block1EvaluationOffRadio.check();
    await this.block1MessageTextarea.fill(message);
  }
}
