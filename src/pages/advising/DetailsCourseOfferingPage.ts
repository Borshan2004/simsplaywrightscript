import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DetailsCourseOfferingPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly detailOffersTable: Locator;
  readonly semesterCodeSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.detailsCourseOffering);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.detailOffersTable = page.getByTestId('detailOffersTable');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
  }

  async waitForReady(): Promise<void> {
    await this.detailOffersTable.waitFor({ state: 'visible' });
  }
}
