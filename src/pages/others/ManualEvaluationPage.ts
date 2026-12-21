import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ManualEvaluationPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly evaluationForm: Locator;
  readonly semesterSelect: Locator;
  readonly courseCodeInput: Locator;
  readonly sectionInput: Locator;
  readonly facultyInput: Locator;
  readonly option1Checkbox: Locator;
  readonly option2Checkbox: Locator;
  readonly option3Checkbox: Locator;
  readonly option4Checkbox: Locator;
  readonly option5Checkbox: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.manualEvaluation);
    this.navbar = new NavbarComponent(page, 'navbar');
    // TODO(test-id): missing id/data-testid on evaluation form, semester, courseCode, section, faculty, and Submit button in SIMS
    this.evaluationForm = page.locator('form[action*="evaluationsave"]');
    this.semesterSelect = this.evaluationForm.locator('select[name="semester"]');
    this.courseCodeInput = this.evaluationForm.locator('input[name="courseCode"]');
    this.sectionInput = this.evaluationForm.locator('input[name="section"]');
    this.facultyInput = this.evaluationForm.locator('input[name="faculty"]');
    this.option1Checkbox = page.getByTestId('evopt1');
    this.option2Checkbox = page.getByTestId('evopt2');
    this.option3Checkbox = page.getByTestId('evopt3');
    this.option4Checkbox = page.getByTestId('evopt4');
    this.option5Checkbox = page.getByTestId('evopt5');
    this.submitButton = this.evaluationForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.option5Checkbox.waitFor({ state: 'visible' });
  }

  async fillEvaluationDraft(course: string, section: string, faculty: string): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.courseCodeInput.fill(course);
    await this.sectionInput.fill(section);
    await this.facultyInput.fill(faculty);
    await this.option5Checkbox.check();
    return semester;
  }
}
