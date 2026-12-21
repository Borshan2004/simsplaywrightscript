import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class FinalExamPage extends BasePage {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly conflictForm: Locator;
  readonly semesterSelect: Locator;
  readonly examDateInput: Locator;
  readonly startHourSelect: Locator;
  readonly startMinSelect: Locator;
  readonly startAmPmSelect: Locator;
  readonly endHourSelect: Locator;
  readonly endMinSelect: Locator;
  readonly endAmPmSelect: Locator;
  readonly firstCourseInput: Locator;
  readonly firstSectionInput: Locator;
  readonly checkConflictButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.finalExam);
    this.conflictForm = page.getByTestId('frmconflict');
    // TODO(test-id): missing id/data-testid on semesterID, course[], section[], Check Conflict, and Save buttons in SIMS
    this.semesterSelect = this.conflictForm.locator('select[name="semesterID"]');
    this.examDateInput = page.getByTestId('examdate');
    this.startHourSelect = page.getByTestId('startHour');
    this.startMinSelect = page.getByTestId('startMin');
    this.startAmPmSelect = page.getByTestId('startampm');
    this.endHourSelect = page.getByTestId('endHour');
    this.endMinSelect = page.getByTestId('endMin');
    this.endAmPmSelect = page.getByTestId('endampm');
    this.firstCourseInput = this.conflictForm.locator('input[name="course[]"]').first();
    this.firstSectionInput = this.conflictForm.locator('input[name="section[]"]').first();
    this.checkConflictButton = this.conflictForm.locator('input[type="submit"]');
    this.saveButton = this.conflictForm.locator('input[onclick*="savetiming"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.conflictForm.waitFor({ state: 'visible' });
  }

  async checkScheduleConflict(examDate: string, course: string, section: string): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.examDateInput.fill(examDate);
    await this.startHourSelect.selectOption('09');
    await this.startMinSelect.selectOption('00');
    await this.startAmPmSelect.selectOption('AM');
    await this.endHourSelect.selectOption('11');
    await this.endMinSelect.selectOption('00');
    await this.endAmPmSelect.selectOption('AM');
    await this.firstCourseInput.fill(course);
    await this.firstSectionInput.fill(section);
    await this.checkConflictButton.click();
    return semester;
  }
}
