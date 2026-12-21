import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CurrentOfferedCoursesPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly offersTable: Locator;
  readonly semesterCodeSelect: Locator;
  readonly actionButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.offeredCourses);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.offersTable = page.getByTestId('offersTable');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
    this.actionButton = page.getByTestId('myBtn');
  }

  async waitForReady(): Promise<void> {
    await this.offersTable.waitFor({ state: 'visible' });
  }
}
