import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FacultyEmailRequestPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly requestTable: Locator;
  readonly firstEmailInput: Locator;
  readonly firstSaveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.facultyEmailRequest);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.requestTable = page.getByTestId('categoryTable');
    // TODO(test-id): missing id/data-testid on row Save buttons in SIMS Faculty Email Request
    this.firstEmailInput = this.requestTable.locator('input[name="nsuEmail"]').first();
    this.firstSaveButton = this.requestTable.locator('input[onclick*="updateNsuEmail"]').first();
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.requestTable.waitFor({ state: 'visible' });
  }

  async fillFirstEmailDraft(email: string): Promise<void> {
    await this.firstEmailInput.fill(email);
  }
}
