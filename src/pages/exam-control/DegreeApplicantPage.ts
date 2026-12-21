import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DegreeApplicantPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly applicantForm: Locator;
  readonly meetingNumberSelect: Locator;
  readonly studentNumberInput: Locator;
  readonly decisionSelect: Locator;
  readonly commentsInput: Locator;
  readonly addButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.degreeApplicant);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Degree Applicant form controls in SIMS
    this.applicantForm = this.mainContainer.locator('form[action*="convocation/addStudent"]');
    this.meetingNumberSelect = this.applicantForm.locator('select[name="meetingNumber"]');
    this.studentNumberInput = this.applicantForm.locator('input[name="studentNumber"]');
    this.decisionSelect = this.applicantForm.locator('select[name="decision"]');
    this.commentsInput = this.applicantForm.locator('input[name="comments"]');
    this.addButton = this.applicantForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async fillDegreeApplicantDraft(studentNumber: string, comments: string): Promise<string> {
    if ((await this.meetingNumberSelect.locator('option').count()) > 1) {
      await this.selectFirstValidOption(this.meetingNumberSelect);
    }
    await this.studentNumberInput.fill(studentNumber);
    const decision = await this.selectFirstValidOption(this.decisionSelect);
    await this.commentsInput.fill(comments);
    return decision;
  }
}
