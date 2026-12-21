import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewDegreePage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly degreeFormContainer: Locator;
  readonly degreeNameInput: Locator;
  readonly departmentSelect: Locator;
  readonly degreeDescriptionTextarea: Locator;
  readonly degreeShortNameInput: Locator;
  readonly totalCreditInput: Locator;
  readonly probationMarginInput: Locator;
  readonly degreeSalutationInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addDegree);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.degreeFormContainer = page.getByTestId('degreeForm');
    this.degreeNameInput = page.getByTestId('degreeName');
    this.departmentSelect = page.getByTestId('departmentID');
    this.degreeDescriptionTextarea = page.getByTestId('degreeDescription');
    this.degreeShortNameInput = page.getByTestId('degreeShortName');
    this.totalCreditInput = page.getByTestId('totalCredit');
    this.probationMarginInput = page.getByTestId('probationMargin');
    this.degreeSalutationInput = page.getByTestId('degreeSalutation');
  }

  async waitForReady(): Promise<void> {
    await this.degreeFormContainer.waitFor({ state: 'visible' });
  }
}
