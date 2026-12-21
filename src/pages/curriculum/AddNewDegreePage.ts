import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewDegreePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly degreeFormContainer: Locator;
  readonly degreeNameInput: Locator;
  readonly departmentSelect: Locator;
  readonly degreeDescriptionTextarea: Locator;
  readonly degreeLevelGraduateRadio: Locator;
  readonly degreeShortNameInput: Locator;
  readonly totalCreditInput: Locator;
  readonly probationMarginInput: Locator;
  readonly degreeCodeInput: Locator;
  readonly degreeSalutationInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addDegree);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.degreeFormContainer = page.getByTestId('degreeForm');
    this.degreeNameInput = page.getByTestId('degreeName');
    this.departmentSelect = page.getByTestId('departmentID');
    this.degreeDescriptionTextarea = page.getByTestId('degreeDescription');
    // TODO(test-id): duplicate id="degreeLevel" and missing id on degreeCode/save in SIMS Add New Degree
    this.degreeLevelGraduateRadio = this.degreeFormContainer.locator(
      'input[name="degreeLevel"][value="graduate"]',
    );
    this.degreeShortNameInput = page.getByTestId('degreeShortName');
    this.totalCreditInput = page.getByTestId('totalCredit');
    this.probationMarginInput = page.getByTestId('probationMargin');
    this.degreeCodeInput = this.degreeFormContainer.locator('input[name="degreeCode"]');
    this.degreeSalutationInput = page.getByTestId('degreeSalutation');
    this.saveButton = this.degreeFormContainer.locator('input[name="save"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.degreeFormContainer.waitFor({ state: 'visible' });
  }

  async fillDegreeDraft(
    name: string,
    description: string,
    shortName: string,
    totalCredit: string,
    probationMargin: string,
    code: string,
    salutation: string,
  ): Promise<string> {
    await this.degreeNameInput.fill(name);
    const department = await this.selectFirstValidOption(this.departmentSelect);
    await this.degreeDescriptionTextarea.fill(description);
    await this.degreeLevelGraduateRadio.check();
    await this.degreeShortNameInput.fill(shortName);
    await this.totalCreditInput.fill(totalCredit);
    await this.probationMarginInput.fill(probationMargin);
    await this.degreeCodeInput.fill(code);
    await this.degreeSalutationInput.fill(salutation);
    return department;
  }
}
