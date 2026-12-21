import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class SetupDeptCourseOfferingPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly setupForm: Locator;
  readonly semesterSelect: Locator;
  readonly editButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.setupDeptCourseOffering);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Edit submit button in SIMS Setup Dept. Course Offering
    this.setupForm = this.mainContainer.locator('form[action*="settings/secretary"]');
    this.semesterSelect = page.getByTestId('semesterOffer');
    this.editButton = this.setupForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.semesterSelect.waitFor({ state: 'visible' });
  }

  async selectSemesterForOffering(): Promise<string> {
    return this.selectFirstValidOption(this.semesterSelect);
  }
}
