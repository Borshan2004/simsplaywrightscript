import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class GenerateStudentPasswordPage extends BasePage {
  readonly configForm: Locator;
  readonly userTypeSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.generateStudentPassword);
    this.configForm = page.getByTestId('frmConfig');
    this.userTypeSelect = page.getByTestId('userType');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
  }

  async waitForReady(): Promise<void> {
    await this.configForm.waitFor({ state: 'visible' });
  }
}
