import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ParentLetterPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly startIdInput: Locator;
  readonly endIdInput: Locator;
  readonly studentIdInput: Locator;
  readonly letterTextarea: Locator;

  constructor(page: Page) {
    super(page, ROUTES.parentLetter);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.startIdInput = page.getByTestId('startID');
    this.endIdInput = page.getByTestId('endID');
    this.studentIdInput = page.getByTestId('studentID');
    this.letterTextarea = page.getByTestId('letter');
  }

  async waitForReady(): Promise<void> {
    await this.startIdInput.waitFor({ state: 'visible' });
  }
}
