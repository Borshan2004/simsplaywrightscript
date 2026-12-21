import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class PendingRegistrationPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly registerForm: Locator;
  readonly semesterSelect: Locator;
  readonly batchSelect: Locator;
  readonly programSelect: Locator;
  readonly viewFilesButton: Locator;
  readonly selectAllCheckbox: Locator;
  readonly selectAllLateCheckbox: Locator;

  constructor(page: Page) {
    super(page, ROUTES.pendingRegistration);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.registerForm = page.getByTestId('frmRegister');
    this.semesterSelect = page.getByTestId('semester');
    this.batchSelect = page.getByTestId('batch');
    this.programSelect = page.getByTestId('prog');
    // TODO(test-id): missing id/data-testid on View/Submit button in SIMS Pending Registration
    this.viewFilesButton = this.mainContainer.locator('input[onclick*="viewfiles"]');
    this.selectAllCheckbox = page.getByTestId('selall');
    this.selectAllLateCheckbox = page.getByTestId('selalllate');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.registerForm.waitFor({ state: 'visible' });
  }

  async selectRegistrationFilters(): Promise<{
    semester: string;
    batch: string;
    program: string;
  }> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    const batch = await this.selectFirstValidOption(this.batchSelect);
    const program = await this.selectFirstValidOption(this.programSelect);
    await this.selectAllCheckbox.check();
    await this.selectAllLateCheckbox.check();
    return { semester, batch, program };
  }
}
