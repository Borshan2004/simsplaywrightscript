import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FeesManagementPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly feesTable: Locator;
  readonly feesForm: Locator;
  readonly firstFeeTitleInput: Locator;
  readonly firstFeeAmountInput: Locator;
  readonly firstFeeAmountNewInput: Locator;
  readonly firstFeeProgramSelect: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.feesManagement);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.feesTable = page.getByTestId('roomsdept');
    // TODO(test-id): missing id/data-testid on Fees Management inputs and Save button in SIMS
    this.feesForm = this.mainContainer.locator('form[action*="savefees"]');
    this.firstFeeTitleInput = this.feesTable.locator('input[name="fee_title[]"]').first();
    this.firstFeeAmountInput = this.feesTable.locator('input[name="fee_amount[]"]').first();
    this.firstFeeAmountNewInput = this.feesTable.locator('input[name="fee_amount_new[]"]').first();
    this.firstFeeProgramSelect = this.feesTable.locator('select[name="fee_program[]"]').first();
    this.saveButton = this.feesForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.feesTable.waitFor({ state: 'visible' });
  }

  async editFirstFeeDraft(amount: string, newAmount: string): Promise<string> {
    const program = await this.selectFirstValidOption(this.firstFeeProgramSelect);
    await this.firstFeeAmountInput.fill(amount);
    await this.firstFeeAmountNewInput.fill(newAmount);
    return program;
  }
}
