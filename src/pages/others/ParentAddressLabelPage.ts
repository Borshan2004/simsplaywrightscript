import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ParentAddressLabelPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly labelForm: Locator;
  readonly statusSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly printLabelButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.parentAddressLabel);
    this.navbar = new NavbarComponent(page, 'navbar');
    // TODO(test-id): missing id/data-testid on form, status, and Print Label submit button in SIMS
    this.labelForm = page.locator('form[action*="getaddresslabel"]');
    this.statusSelect = this.labelForm.locator('select[name="status"]');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.printLabelButton = this.labelForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.startIdInput.waitFor({ state: 'visible' });
  }

  async generateLabels(
    startId: string,
    endId: string,
  ): Promise<{ status: string; httpStatus: number }> {
    const status = await this.selectFirstValidOption(this.statusSelect);
    await this.startIdInput.fill(startId);
    await this.endIdInput.fill(endId);
    const httpStatus = await this.submitAndAwaitPopupPost(
      this.printLabelButton,
      '/common/getaddresslabel',
    );
    return { status, httpStatus };
  }
}
