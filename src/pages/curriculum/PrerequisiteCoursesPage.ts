import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PrerequisiteCoursesPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly departmentSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.prerequisiteCourses);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.departmentSelect = page.getByTestId('department');
  }

  async waitForReady(): Promise<void> {
    await this.departmentSelect.waitFor({ state: 'visible' });
  }
}
