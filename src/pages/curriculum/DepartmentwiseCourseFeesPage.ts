import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class DepartmentwiseCourseFeesPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly courseFeesTable: Locator;
  readonly feesForm: Locator;
  readonly firstCourseCodeInput: Locator;
  readonly firstProgramSelect: Locator;
  readonly firstCourseFeeInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.departmentwiseCourseFees);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    this.courseFeesTable = page.getByTestId('roomsdept');
    // TODO(test-id): missing id/data-testid on Departmentwise Course Fees inputs and Save button in SIMS
    this.feesForm = this.mainContainer.locator('form[action*="saveothercoursefees"]');
    this.firstCourseCodeInput = this.courseFeesTable.locator('input[name="courseCode[]"]').first();
    this.firstProgramSelect = this.courseFeesTable.locator('select[name="programCode[]"]').first();
    this.firstCourseFeeInput = this.courseFeesTable.locator('input[name="courseFee[]"]').first();
    this.saveButton = this.feesForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.courseFeesTable.waitFor({ state: 'visible' });
  }

  async editFirstCourseFeeDraft(feeAmount: string): Promise<string> {
    const program = await this.selectFirstValidOption(this.firstProgramSelect);
    await this.firstCourseFeeInput.fill(feeAmount);
    return program;
  }
}
