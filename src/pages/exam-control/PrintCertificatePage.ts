import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PrintCertificatePage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly studentIdInput: Locator;
  readonly degreeNameSelect: Locator;
  readonly convocationSelect: Locator;
  readonly certificateTypeSelect: Locator;
  readonly certificateSerialInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.printCertificate);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.studentIdInput = page.getByTestId('studentid');
    this.degreeNameSelect = page.getByTestId('degreeName');
    this.convocationSelect = page.getByTestId('convocation');
    this.certificateTypeSelect = page.getByTestId('certificateType');
    this.certificateSerialInput = page.getByTestId('certificateSerial');
  }

  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
