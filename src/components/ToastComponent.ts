import { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class ToastComponent extends BaseComponent {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly message: Locator;
  readonly successBanner: Locator;
  readonly errorBanner: Locator;
  readonly dismissButton: Locator;

  constructor(page: Page, rootTestId = 'toast-container') {
    super(page, rootTestId);
    this.message = this.root.getByTestId('toast-message');
    this.successBanner = this.root.getByTestId('toast-success-banner');
    this.errorBanner = this.root.getByTestId('toast-error-banner');
    this.dismissButton = this.root.getByTestId('toast-dismiss-btn');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async dismiss(): Promise<void> {
    if (await this.dismissButton.isVisible()) {
      await this.dismissButton.click();
    }
  }
}
