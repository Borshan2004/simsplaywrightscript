import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentEnrollmentListPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly semesterSelect: Locator;
  readonly batchSelect: Locator;
  readonly offerIdSelect: Locator;
  readonly listTypeSelect: Locator;
  readonly showAllInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.enrollmentList);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.semesterSelect = page.getByTestId('semester');
    this.batchSelect = page.getByTestId('batch');
    this.offerIdSelect = page.getByTestId('offerid');
    this.listTypeSelect = page.getByTestId('listtype');
    this.showAllInput = page.getByTestId('showAll');
  }

  async waitForReady(): Promise<void> {
    await this.semesterSelect.waitFor({ state: 'visible' });
  }
}
