import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CancelPrintedCertificatePage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly certificateTypeSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.cancelPrintedCertificate);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.certificateTypeSelect = page.getByTestId('type');
  }

  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
