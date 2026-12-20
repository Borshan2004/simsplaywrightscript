import { Page } from '@playwright/test';
import { resolveRoute } from '@config/routes';

export abstract class BasePage {
  readonly page: Page;
  readonly url: string;

  constructor(page: Page, url: string) {
    this.page = page;
    this.url = url;
  }

  async goto(): Promise<void> {
    await this.page.goto(resolveRoute(this.url), { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  abstract waitForReady(): Promise<void>;
}
