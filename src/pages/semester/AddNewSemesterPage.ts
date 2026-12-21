import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewSemesterPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly semesterFormContainer: Locator;
  readonly semesterNameSelect: Locator;
  readonly semesterYearSelect: Locator;
  readonly semesterCodeInput: Locator;
  readonly specialNotesTextarea: Locator;
  readonly semesterStartDateInput: Locator;
  readonly semesterEndDateInput: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addSemester);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.semesterFormContainer = page.getByTestId('semesterForm');
    this.semesterNameSelect = page.getByTestId('semesterName');
    this.semesterYearSelect = page.getByTestId('semesterYear');
    this.semesterCodeInput = page.getByTestId('semesterCode');
    this.specialNotesTextarea = page.getByTestId('specialNotes');
    this.semesterStartDateInput = page.getByTestId('semesterStartDate');
    this.semesterEndDateInput = page.getByTestId('semesterEndDate');
  }

  async waitForReady(): Promise<void> {
    await this.semesterFormContainer.waitFor({ state: 'visible' });
  }
}
