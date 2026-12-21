import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class StudentReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly semesterCodeSelect: Locator;
  readonly programSelect: Locator;
  readonly typeSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.studentReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
    this.programSelect = page.getByTestId('program');
    this.typeSelect = page.getByTestId('type');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
