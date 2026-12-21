import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class ImportAdvisingSchedulePage extends BasePage {
  readonly importForm: Locator;
  readonly contentWrapper: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importAdvisingSchedule);
    this.importForm = page.getByTestId('frmConfig');
    this.contentWrapper = page.getByTestId('contentwrapper');
  }

  async waitForReady(): Promise<void> {
    await this.importForm.waitFor({ state: 'visible' });
  }
}
