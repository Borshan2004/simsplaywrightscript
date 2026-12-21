import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CourseOfferSetupPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly semesterSelect: Locator;
  readonly editButton: Locator;
  readonly viewButton: Locator;
  readonly downloadButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.courseOfferSetup);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.semesterSelect = page.getByTestId('semesterOffer');
    // TODO(test-id): missing id/data-testid on Edit, View, and Download buttons in SIMS Course Offer Setup
    this.editButton = this.mainContainer.locator('input[onclick*="editcourseoffer"]');
    this.viewButton = this.mainContainer.locator('input[onclick*="viewoffer"]');
    this.downloadButton = this.mainContainer.locator('input[onclick*="downloadoffer"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.semesterSelect.waitFor({ state: 'visible' });
  }

  async viewSelectedSemesterOffers(): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.viewButton.click();
    return semester;
  }
}
