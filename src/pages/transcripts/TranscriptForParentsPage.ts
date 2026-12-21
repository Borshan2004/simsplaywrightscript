import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class TranscriptForParentsPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly transcriptForm: Locator;
  readonly batchSelect: Locator;
  readonly statusSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly studentIdInput: Locator;
  readonly allCheckbox: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.transcriptForParents);
    this.navbar = new NavbarComponent(page, 'navbar-container');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on form, batch, status, and Submit button in SIMS Transcript for Parents
    this.transcriptForm = this.mainContainer.locator('form[action*="getunofficialsforparents"]');
    this.batchSelect = this.transcriptForm.locator('select[name="batch"]');
    this.statusSelect = this.transcriptForm.locator('select[name="status"]');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.studentIdInput = page.getByTestId('studentID');
    this.allCheckbox = page.getByTestId('all');
    this.submitButton = this.transcriptForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async enterIdRange(startId: string, endId: string): Promise<void> {
    await this.startIdInput.fill(startId);
    await this.endIdInput.fill(endId);
  }

  async submitFilteredTranscript(
    studentId: string,
  ): Promise<{ batch: string; status: string; httpStatus: number }> {
    const batch = await this.selectFirstValidOption(this.batchSelect);
    const status = await this.selectFirstValidOption(this.statusSelect);
    await this.enterIdRange(studentId, studentId);
    const httpStatus = await this.submitAndAwaitPopupPost(
      this.submitButton,
      '/transcript/getunofficialsforparents',
    );
    return { batch, status, httpStatus };
  }
}
