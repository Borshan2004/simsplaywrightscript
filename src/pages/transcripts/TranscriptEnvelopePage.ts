import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class TranscriptEnvelopePage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly envelopeForm: Locator;
  readonly firstPrintCheckbox: Locator;
  readonly firstCopiesInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.transcriptEnvelope);
    this.navbar = new NavbarComponent(page, 'navbar-container');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on envelope form, printopt, copies, and Print Selected button in SIMS
    this.envelopeForm = this.mainContainer.locator('form[action*="printtranscriptenvelope"]');
    this.firstPrintCheckbox = this.envelopeForm.locator('input[name^="printopt"]').first();
    this.firstCopiesInput = this.envelopeForm.locator('input[name^="copies"]').first();
    this.submitButton = this.envelopeForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async selectFirstEnvelopeAndSubmit(copies = '1'): Promise<void> {
    await this.firstPrintCheckbox.check();
    await this.firstCopiesInput.fill(copies);
    await this.submitButton.click();
  }
}
