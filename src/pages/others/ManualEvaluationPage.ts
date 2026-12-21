import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class ManualEvaluationPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly option1Checkbox: Locator;
  readonly option2Checkbox: Locator;
  readonly option3Checkbox: Locator;
  readonly option4Checkbox: Locator;
  readonly option5Checkbox: Locator;

  constructor(page: Page) {
    super(page, ROUTES.manualEvaluation);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.option1Checkbox = page.getByTestId('evopt1');
    this.option2Checkbox = page.getByTestId('evopt2');
    this.option3Checkbox = page.getByTestId('evopt3');
    this.option4Checkbox = page.getByTestId('evopt4');
    this.option5Checkbox = page.getByTestId('evopt5');
  }

  async waitForReady(): Promise<void> {
    await this.option5Checkbox.waitFor({ state: 'visible' });
  }
}
