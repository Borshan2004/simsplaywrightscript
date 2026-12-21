import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ChangeRecordsPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly tableWrapper: Locator;
  readonly recordsTable: Locator;
  readonly recordTypeSelect: Locator;
  readonly studentNumberInput: Locator;
  readonly officeInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.changeRecords);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.tableWrapper = page.getByTestId('dataTable_wrapper');
    this.recordsTable = page.getByTestId('dataTable');
    this.recordTypeSelect = page.getByTestId('recordType');
    this.studentNumberInput = page.getByTestId('studentNumber');
    this.officeInput = page.getByTestId('office');
  }

  async waitForReady(): Promise<void> {
    await this.tableWrapper.waitFor({ state: 'visible' });
  }
}
