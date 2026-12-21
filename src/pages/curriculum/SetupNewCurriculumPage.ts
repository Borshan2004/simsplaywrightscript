import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class SetupNewCurriculumPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly curriculumForm: Locator;
  readonly programCodeSelect: Locator;
  readonly programCodeListSelect: Locator;
  readonly curriculumNameInput: Locator;
  readonly semesterInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.setupNewCurriculum);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.curriculumForm = page.getByTestId('newC');
    this.programCodeSelect = page.getByTestId('programCode');
    this.programCodeListSelect = page.getByTestId('programCodeList');
    this.curriculumNameInput = page.getByTestId('cName');
    this.semesterInput = page.getByTestId('semester');
    this.submitButton = page.getByTestId('inputButton');
  }

  async waitForReady(): Promise<void> {
    await this.curriculumForm.waitFor({ state: 'visible' });
  }
}
