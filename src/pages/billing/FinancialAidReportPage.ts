import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FinancialAidReportPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly semesterSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.financialAidReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterSelect = page.getByTestId('semesterID');
  }

  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
