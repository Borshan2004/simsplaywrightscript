import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class FinalExamPage extends BasePage {
  readonly conflictForm: Locator;
  readonly examDateInput: Locator;
  readonly startHourSelect: Locator;
  readonly startMinSelect: Locator;
  readonly startAmPmSelect: Locator;
  readonly endHourSelect: Locator;
  readonly endMinSelect: Locator;
  readonly endAmPmSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.finalExam);
    this.conflictForm = page.getByTestId('frmconflict');
    this.examDateInput = page.getByTestId('examdate');
    this.startHourSelect = page.getByTestId('startHour');
    this.startMinSelect = page.getByTestId('startMin');
    this.startAmPmSelect = page.getByTestId('startampm');
    this.endHourSelect = page.getByTestId('endHour');
    this.endMinSelect = page.getByTestId('endMin');
    this.endAmPmSelect = page.getByTestId('endampm');
  }

  async waitForReady(): Promise<void> {
    await this.conflictForm.waitFor({ state: 'visible' });
  }
}
