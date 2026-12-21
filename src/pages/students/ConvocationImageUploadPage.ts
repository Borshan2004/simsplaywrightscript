import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ConvocationImageUploadPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly searchForm: Locator;
  readonly studentIdInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.convocationImageUpload);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.searchForm = page.getByTestId('frmbill');
    this.studentIdInput = page.getByTestId('studentID');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.searchForm.waitFor({ state: 'visible' });
  }
}
