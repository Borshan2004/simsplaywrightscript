import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class SectionRoomChangePage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly searchForm: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.sectionRoomChange);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.searchForm = page.getByTestId('rc-search');
    this.semesterSelect = page.getByTestId('rc-semester');
    this.courseInput = page.getByTestId('rc-course');
    this.sectionInput = page.getByTestId('rc-section');
  }

  async waitForReady(): Promise<void> {
    await this.searchForm.waitFor({ state: 'visible' });
  }
}
