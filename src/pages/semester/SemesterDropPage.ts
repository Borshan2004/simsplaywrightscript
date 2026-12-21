import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class SemesterDropPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly dropCategorySelect: Locator;
  readonly dropTypeSelect: Locator;
  readonly studentIdInput: Locator;
  readonly studentNameInput: Locator;
  readonly studentDepartmentInput: Locator;
  readonly currentStatusInput: Locator;
  readonly semesterCodeSelect: Locator;
  readonly chargeInput: Locator;
  readonly reasonInput: Locator;
  readonly approvedByInput: Locator;
  readonly applicationDateInput: Locator;
  readonly approvalDateInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.semesterDrop);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.dropCategorySelect = page.getByTestId('dropCategory');
    this.dropTypeSelect = page.getByTestId('dropType');
    this.studentIdInput = page.getByTestId('student_id');
    this.studentNameInput = page.getByTestId('studentName');
    this.studentDepartmentInput = page.getByTestId('studentDepartment');
    this.currentStatusInput = page.getByTestId('currentStatus');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
    this.chargeInput = page.getByTestId('charge');
    this.reasonInput = page.getByTestId('reason');
    this.approvedByInput = page.getByTestId('approvedBy');
    this.applicationDateInput = page.getByTestId('applicationDate');
    this.approvalDateInput = page.getByTestId('approvalDate');
    this.submitButton = page.getByTestId('submitBtn');
  }

  async waitForReady(): Promise<void> {
    await this.dropCategorySelect.waitFor({ state: 'visible' });
  }
}
