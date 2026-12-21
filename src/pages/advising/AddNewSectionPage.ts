import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class AddNewSectionPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly sectionTable: Locator;
  readonly addButton: Locator;
  readonly sectionForm: Locator;
  readonly semesterSelect: Locator;
  readonly firstDepartmentSelect: Locator;
  readonly firstCourseInput: Locator;
  readonly firstSectionInput: Locator;
  readonly firstFacultyInput: Locator;
  readonly firstCountsInput: Locator;
  readonly courseInputs: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.addSection);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.sectionTable = page.getByTestId('re_table');
    this.addButton = page.getByTestId('btn1');
    // TODO(test-id): missing id/data-testid on Add New Section form controls in SIMS
    this.sectionForm = page.locator('form[action*="savesection"]');
    this.semesterSelect = this.sectionForm.locator('select[name="semesterCode"]');
    this.firstDepartmentSelect = this.sectionTable.locator('select[name="dept[]"]').first();
    this.courseInputs = this.sectionTable.locator('input[name="course[]"]');
    this.firstCourseInput = this.courseInputs.first();
    this.firstSectionInput = this.sectionTable.locator('input[name="section[]"]').first();
    this.firstFacultyInput = this.sectionTable.locator('input[name="faculty[]"]').first();
    this.firstCountsInput = this.sectionTable.locator('input[name="counts[]"]').first();
    this.saveButton = this.sectionForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.sectionTable.waitFor({ state: 'visible' });
  }

  async fillFirstRowAndAddRow(
    course: string,
    section: string,
    faculty: string,
    capacity: string,
  ): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.selectFirstValidOption(this.firstDepartmentSelect);
    await this.firstCourseInput.fill(course);
    await this.firstSectionInput.fill(section);
    await this.firstFacultyInput.fill(faculty);
    await this.firstCountsInput.fill(capacity);
    await this.addButton.click();
    return semester;
  }
}
