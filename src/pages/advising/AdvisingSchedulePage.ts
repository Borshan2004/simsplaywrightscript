import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class AdvisingSchedulePage extends BasePage {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly scheduleForm: Locator;
  readonly batchSelect: Locator;
  readonly programSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly studentIdInput: Locator;
  readonly dateInput: Locator;
  readonly startTimeInput: Locator;
  readonly endTimeInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advisingSchedule);
    this.scheduleForm = page.getByTestId('frmConfig');
    this.batchSelect = page.getByTestId('batch');
    this.programSelect = page.getByTestId('program');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.studentIdInput = page.getByTestId('studentID');
    this.dateInput = page.getByTestId('date');
    this.startTimeInput = page.getByTestId('startTime');
    this.endTimeInput = page.getByTestId('endTime');
    // TODO(test-id): missing id/data-testid on Save submit button in SIMS Advising Schedule
    this.saveButton = this.scheduleForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.scheduleForm.waitFor({ state: 'visible' });
  }

  async fillScheduleDraft(
    startId: string,
    endId: string,
    studentId: string,
    date: string,
    startTime: string,
    endTime: string,
  ): Promise<{ batch: string; program: string }> {
    const batch = await this.selectFirstValidOption(this.batchSelect);
    const program = await this.selectFirstValidOption(this.programSelect);
    await this.startIdInput.fill(startId);
    await this.endIdInput.fill(endId);
    await this.studentIdInput.fill(studentId);
    await this.dateInput.fill(date);
    await this.startTimeInput.fill(startTime);
    await this.endTimeInput.fill(endTime);
    return { batch, program };
  }
}
