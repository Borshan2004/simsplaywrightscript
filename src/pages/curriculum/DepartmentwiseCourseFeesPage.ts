import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DepartmentwiseCourseFeesPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly courseFeesTable: Locator;

  constructor(page: Page) {
    super(page, ROUTES.departmentwiseCourseFees);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.courseFeesTable = page.getByTestId('roomsdept');
  }

  async waitForReady(): Promise<void> {
    await this.courseFeesTable.waitFor({ state: 'visible' });
  }
}
