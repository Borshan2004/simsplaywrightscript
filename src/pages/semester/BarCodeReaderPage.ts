import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class BarCodeReaderPage extends BasePage {
  readonly barCodeForm: Locator;
  readonly barcodeInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.barCodeReader);
    this.barCodeForm = page.getByTestId('frmBarCode');
    this.barcodeInput = page.getByTestId('barcode');
  }

  async waitForReady(): Promise<void> {
    await this.barCodeForm.waitFor({ state: 'visible' });
  }
}
