import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PreAdvisingPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly preAdvisingForm: Locator;
  readonly coursesInput: Locator;
  readonly editButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.preAdvising);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Edit submit button in SIMS Pre-advising
    this.preAdvisingForm = this.mainContainer.locator('form[action*="savepreadvising"]');
    this.coursesInput = page.getByTestId('courses');
    this.editButton = this.preAdvisingForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.coursesInput.waitFor({ state: 'visible' });
  }

  async fillCoursesDraft(courses: string): Promise<void> {
    await this.coursesInput.fill(courses);
  }
}
