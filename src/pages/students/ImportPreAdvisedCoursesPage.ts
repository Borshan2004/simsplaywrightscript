import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ImportPreAdvisedCoursesPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly importForm: Locator;

  constructor(page: Page) {
    super(page, ROUTES.importPreAdvisedCourses);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.importForm = page.getByTestId('frmConfig');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.importForm.waitFor({ state: 'visible' });
  }
}
