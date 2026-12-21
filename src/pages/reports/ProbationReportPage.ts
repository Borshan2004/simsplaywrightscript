import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ProbationReportPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly frmConfigForm: Locator;
  readonly semesterCodeToSelect: Locator;
  readonly semesterCodeFromSelect: Locator;
  readonly programSelect: Locator;
  readonly typeSelect: Locator;
  readonly probationSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.probationReport);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.frmConfigForm = page.getByTestId('frmConfig');
    this.semesterCodeToSelect = page.getByTestId('semesterCodeTo');
    this.semesterCodeFromSelect = page.getByTestId('semesterCodeFrom');
    this.programSelect = page.getByTestId('program');
    this.typeSelect = page.getByTestId('type');
    this.probationSelect = page.getByTestId('probation');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }
}
