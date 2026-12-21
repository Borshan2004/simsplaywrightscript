import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class OfficialTranscriptPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly transcriptForm: Locator;
  readonly studentIdInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.officialTranscript);
    this.navbar = new NavbarComponent(page, 'navbar-container');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on form, studentid input, and Submit button in SIMS Official Transcript
    this.transcriptForm = this.mainContainer.locator('form[action*="getmaintranscript"]');
    this.studentIdInput = this.transcriptForm.locator('input[name="studentid"]');
    this.submitButton = this.transcriptForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async submitStudentTranscript(studentId: string): Promise<void> {
    await this.studentIdInput.fill(studentId);
    await this.submitButton.click({ timeout: 60_000 });
  }
}
