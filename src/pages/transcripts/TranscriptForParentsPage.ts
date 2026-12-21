import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class TranscriptForParentsPage extends BasePage {
  // === ZONE 1: Composed Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly allCheckbox: Locator;

  constructor(page: Page) {
    super(page, ROUTES.transcriptForParents);
    this.navbar = new NavbarComponent(page, 'navbar-container');
    this.mainContainer = page.getByTestId('main-container');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.allCheckbox = page.getByTestId('all');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async enterIdRange(startId: string, endId: string): Promise<void> {
    await this.startIdInput.fill(startId);
    await this.endIdInput.fill(endId);
  }
}
