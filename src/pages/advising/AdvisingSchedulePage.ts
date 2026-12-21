import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class AdvisingSchedulePage extends BasePage {
  readonly scheduleForm: Locator;
  readonly batchSelect: Locator;
  readonly programSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly studentIdInput: Locator;
  readonly dateInput: Locator;
  readonly startTimeInput: Locator;
  readonly endTimeInput: Locator;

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
  }

  async waitForReady(): Promise<void> {
    await this.scheduleForm.waitFor({ state: 'visible' });
  }
}
