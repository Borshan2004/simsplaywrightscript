import { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class ModalComponent extends BaseComponent {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly title: Locator;
  readonly body: Locator;
  readonly confirmButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page, rootTestId = 'modal-root') {
    super(page, rootTestId);
    this.title = this.root.getByTestId('modal-title');
    this.body = this.root.getByTestId('modal-body');
    this.confirmButton = this.root.getByTestId('modal-confirm-btn');
    this.cancelButton = this.root.getByTestId('modal-cancel-btn');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async confirmIfVisible(): Promise<boolean> {
    const visible = await this.root.isVisible();
    if (!visible) {
      return false;
    }
    await this.confirmButton.click();
    return true;
  }
}
