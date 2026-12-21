import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

/**
 * Page Object for Advising Configuration (`control/config`).
 *
 * Missing test IDs (flagged in specs/07-advising-config.md):
 * - Form inputs (`department[1..3]`, `currentSemester[1..3]`, `nextSemester[1..3]`,
 *   `prevSemester[1..3]`, `studentAdvising[1..3]`, `facultyAdvising[1..3]`,
 *   `finalGradeSubmission[1..3]`, `facultyEvaluation[1..3]`, `advisingMessage[1..3]`)
 *   and the Save submit button lack `id` / `data-testid` attributes on the live DOM.
 */
export class AdvisingConfigPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly configForm: Locator;

  constructor(page: Page) {
    super(page, ROUTES.advisingConfig);
    this.navbar = new NavbarComponent(page, 'navbar');

    this.configForm = page.getByTestId('frmConfig');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.configForm.waitFor({ state: 'visible' });
  }
}
