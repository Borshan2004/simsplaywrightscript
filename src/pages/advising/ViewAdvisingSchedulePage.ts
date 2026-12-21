import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class ViewAdvisingSchedulePage extends BasePage {
  readonly contentWrapper: Locator;

  constructor(page: Page) {
    super(page, ROUTES.viewAdvisingSchedule);
    this.contentWrapper = page.getByTestId('contentwrapper');
  }

  async waitForReady(): Promise<void> {
    await this.contentWrapper.waitFor({ state: 'visible' });
  }
}
