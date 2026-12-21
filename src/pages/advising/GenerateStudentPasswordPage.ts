import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

export class GenerateStudentPasswordPage extends BasePage {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly configForm: Locator;
  readonly userTypeSelect: Locator;
  readonly batchSelect: Locator;
  readonly programSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly generateButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.generateStudentPassword);
    this.configForm = page.getByTestId('frmConfig');
    this.userTypeSelect = page.getByTestId('userType');
    // TODO(test-id): missing id/data-testid on batch, program, and Generate submit button in SIMS
    this.batchSelect = this.configForm.locator('select[name="batch"]');
    this.programSelect = this.configForm.locator('select[name="program"]');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.generateButton = this.configForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.configForm.waitFor({ state: 'visible' });
  }

  async fillPasswordBatchRange(
    startId: string,
    endId: string,
  ): Promise<{
    userType: string;
    batch: string;
    program: string;
  }> {
    const userType = await this.selectFirstValidOption(this.userTypeSelect);
    const batch = await this.selectFirstValidOption(this.batchSelect);
    const program = await this.selectFirstValidOption(this.programSelect);
    await this.startIdInput.fill(startId);
    await this.endIdInput.fill(endId);
    return { userType, batch, program };
  }
}
