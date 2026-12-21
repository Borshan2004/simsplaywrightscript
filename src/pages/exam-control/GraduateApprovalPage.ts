import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class GraduateApprovalPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly approvalForm: Locator;
  readonly convocationSelect: Locator;
  readonly meetingNumberSelect: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.graduateApproval);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on Graduate Approval form controls in SIMS
    this.approvalForm = this.mainContainer.locator('form[action*="convocation/degreeApplication"]');
    this.convocationSelect = this.approvalForm.locator('select[name="convocation"]');
    this.meetingNumberSelect = this.approvalForm.locator('select[name="meetingNumber"]');
    this.submitButton = this.approvalForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async filterByConvocation(): Promise<string> {
    const convocation = await this.selectFirstValidOption(this.convocationSelect);
    await this.submitButton.click();
    return convocation;
  }
}
