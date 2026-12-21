import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ModalComponent } from '@components/ModalComponent';
import { ToastComponent } from '@components/ToastComponent';
import { ROUTES } from '@config/routes';

export class LoginPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly toast: ToastComponent;
  readonly sessionModal: ModalComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorBanner: Locator;

  constructor(page: Page) {
    super(page, ROUTES.login);
    this.toast = new ToastComponent(page);
    this.sessionModal = new ModalComponent(page, 'session-takeover-modal');

    this.usernameInput = page.getByTestId('userName');
    // TODO(test-id): missing id/data-testid on password input (name="userPassword") in SIMS login page
    this.passwordInput = page.locator('input[name="userPassword"]');
    // TODO(test-id): missing id/data-testid on submit button (value="Login") in SIMS login page
    this.submitButton = page.locator('input[type="submit"]');
    // TODO(test-id): missing id/data-testid on login error banner in SIMS login page
    this.errorBanner = page.getByTestId('main-container').locator('strong');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async loginAndConfirmSessionTakeover(username: string, password: string): Promise<void> {
    await this.login(username, password);
    await this.sessionModal.confirmIfVisible();
  }
}
