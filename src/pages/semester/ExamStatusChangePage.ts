import { Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

/**
 * Exam Status Change (`newfeature/examstatuschange`) currently returns an empty body on the server.
 */
export class ExamStatusChangePage extends BasePage {
  constructor(page: Page) {
    super(page, ROUTES.examStatusChange);
  }

  async waitForReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
