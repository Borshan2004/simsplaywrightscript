import { Locator, Page } from '@playwright/test';

export abstract class BaseComponent {
  protected readonly page: Page;
  protected readonly root: Locator;

  constructor(page: Page, rootTestId: string) {
    this.page = page;
    this.root = page.getByTestId(rootTestId);
  }
}
