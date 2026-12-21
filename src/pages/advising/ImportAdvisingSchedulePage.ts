import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class ImportAdvisingSchedulePage extends BasePage {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly importForm: Locator;
  readonly contentWrapper: Locator;
  readonly semesterSelect: Locator;
  readonly csvFileInput: Locator;
  readonly clearAllCheckbox: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importAdvisingSchedule);
    this.importForm = page.getByTestId('frmConfig');
    this.contentWrapper = page.getByTestId('contentwrapper');
    // TODO(test-id): missing id/data-testid on semesterCode, csvfile, clearall, and Save button in SIMS
    this.semesterSelect = this.importForm.locator('select[name="semesterCode"]');
    this.csvFileInput = this.importForm.locator('input[name="csvfile"]');
    this.clearAllCheckbox = this.importForm.locator('input[name="clearall"]');
    this.saveButton = this.importForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.importForm.waitFor({ state: 'visible' });
  }

  async prepareScheduleImport(fileName = 'advising-schedule.csv'): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.attachSampleCsv(
      this.csvFileInput,
      fileName,
      'studentID,date,startTime,endTime\n1000001,2026-12-22,09:00,10:00\n',
    );
    await this.clearAllCheckbox.check();
    return semester;
  }
}
