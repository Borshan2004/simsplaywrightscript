import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CgpaReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly batchSelect: Locator;
  readonly semesterSelect: Locator;
  readonly programSelect: Locator;
  readonly startCGPAInput: Locator;
  readonly endCGPAInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.cgpaReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.batchSelect = page.getByTestId('batch');
    this.semesterSelect = page.getByTestId('semester');
    this.programSelect = page.getByTestId('program');
    this.startCGPAInput = page.getByTestId('startCGPA');
    this.endCGPAInput = page.getByTestId('endCGPA');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
