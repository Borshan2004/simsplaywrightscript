import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FacultyEmailReportPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly tableWrapper: Locator;
  readonly reportTable: Locator;

  constructor(page: Page) {
    super(page, ROUTES.facultyEmailReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.tableWrapper = page.getByTestId('dataTable_wrapper');
    this.reportTable = page.getByTestId('dataTable');
  }

  async waitForReady(): Promise<void> {
    await this.tableWrapper.waitFor({ state: 'visible' });
  }
}
