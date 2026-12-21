import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PreAdvisingPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly coursesInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.preAdvising);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.coursesInput = page.getByTestId('courses');
  }

  async waitForReady(): Promise<void> {
    await this.coursesInput.waitFor({ state: 'visible' });
  }
}
