import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ViewExistingCurriculumPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly mainContainer: Locator;
  readonly studentListTextarea: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.viewExistingCurriculum);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.studentListTextarea = page.getByTestId('studentList');
    this.saveButton = page.getByTestId('saveBtn');
  }

  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
