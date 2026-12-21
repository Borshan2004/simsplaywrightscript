import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class SectionCancellationPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly searchForm: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.sectionCancellation);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Section Cancellation search controls in SIMS
    this.searchForm = this.mainContainer.locator('form[action*="searchcancelsection"]');
    this.semesterSelect = this.searchForm.locator('select[name="semesterCode"]');
    this.courseInput = this.searchForm.locator('input[name="course"]');
    this.sectionInput = this.searchForm.locator('input[name="section"]');
    this.searchButton = this.searchForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async searchSections(course: string, section: string): Promise<void> {
    const optionCount = await this.semesterSelect.locator('option').count();
    if (optionCount > 1) {
      await this.selectFirstValidOption(this.semesterSelect);
    }
    await this.courseInput.fill(course);
    await this.sectionInput.fill(section);
    await this.searchButton.click();
  }
}
