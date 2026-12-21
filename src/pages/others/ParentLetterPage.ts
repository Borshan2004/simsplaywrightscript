import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ParentLetterPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly letterForm: Locator;
  readonly statusSelect: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly studentIdInput: Locator;
  readonly letterTextarea: Locator;
  readonly alignLeftRadio: Locator;
  readonly generateLetterButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.parentLetter);
    this.navbar = new NavbarComponent(page, 'navbar');
    // TODO(test-id): missing id/data-testid on form, status, signaturealign, and Generate Letter button in SIMS
    this.letterForm = page.locator('form[action*="getparentletter"]');
    this.statusSelect = this.letterForm.locator('select[name="status"]');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.studentIdInput = page.getByTestId('studentID');
    this.letterTextarea = page.getByTestId('letter');
    this.alignLeftRadio = this.letterForm.locator('input[name="signaturealign"][value="left"]');
    this.generateLetterButton = this.letterForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.startIdInput.waitFor({ state: 'visible' });
  }

  async generateParentLetter(
    startId: string,
    endId: string,
    studentId: string,
    letterBody: string,
  ): Promise<string> {
    const status = await this.selectFirstValidOption(this.statusSelect);
    await this.startIdInput.fill(startId);
    await this.endIdInput.fill(endId);
    await this.studentIdInput.fill(studentId);
    await this.letterTextarea.fill(letterBody);
    await this.alignLeftRadio.check();
    await this.generateLetterButton.click();
    return status;
  }
}
