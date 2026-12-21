import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewSemesterPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly semesterFormContainer: Locator;
  readonly semesterNameSelect: Locator;
  readonly semesterYearSelect: Locator;
  readonly semesterCodeInput: Locator;
  readonly specialNotesTextarea: Locator;
  readonly semesterStartDateInput: Locator;
  readonly semesterEndDateInput: Locator;
  readonly firstDepartmentCheckbox: Locator;
  readonly saveButton: Locator;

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
    // TODO(test-id): missing id/data-testid on departments[] checkboxes and Save submit button in SIMS
    this.firstDepartmentCheckbox = this.semesterFormContainer
      .locator('input[name="departments[]"]')
      .first();
    this.saveButton = this.semesterFormContainer.locator('input[name="save"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.semesterFormContainer.waitFor({ state: 'visible' });
  }

  async fillSemesterDraft(
    code: string,
    notes: string,
    startDate: string,
    endDate: string,
  ): Promise<{ name: string; year: string }> {
    const name = await this.selectFirstValidOption(this.semesterNameSelect);
    const year = await this.selectFirstValidOption(this.semesterYearSelect);
    await this.semesterCodeInput.fill(code);
    await this.specialNotesTextarea.fill(notes);
    await this.semesterStartDateInput.fill(startDate);
    await this.semesterEndDateInput.fill(endDate);
    await this.firstDepartmentCheckbox.check();
    return { name, year };
  }
}
