import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ROUTES } from '@config/routes';
import { TIMEOUTS } from '@config/timeouts';

export type GraduateRowAction =
  | 'viewBasic'
  | 'viewDetail'
  | 'editInfo'
  | 'editGraduateBasic';

const ROW_ACTION_HREF_PART: Record<GraduateRowAction, string> = {
  viewBasic: '/students/basicview/',
  viewDetail: '/students/detailview/',
  editInfo: '/graduates/insertionupdate/',
  editGraduateBasic: '/students/editGraduateBasic/',
};

export class GraduatesPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;
  readonly resultsTable: TableComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly studentNumberInput: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly closeDetailedSearchButton: Locator;
  readonly departmentSelect: Locator;
  readonly entryTermSelect: Locator;
  readonly degreeEnrolledSelect: Locator;
  readonly studentNameInput: Locator;
  readonly orderBySelect: Locator;
  readonly sortOrderSelect: Locator;
  readonly addSortButton: Locator;
  readonly searchButton: Locator;
  readonly resultsContainer: Locator;
  readonly firstResultRow: Locator;
  readonly firstRowDeleteLink: Locator;

  constructor(page: Page) {
    super(page, ROUTES.graduates);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsTable = new TableComponent(page, 'flexGrid');

    this.studentNumberInput = page.getByTestId('studentNumber');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.closeDetailedSearchButton = page.getByTestId('closeExtra');
    this.departmentSelect = page.getByTestId('studentDepartment');
    this.entryTermSelect = page.getByTestId('entryTerm');
    this.degreeEnrolledSelect = page.getByTestId('degreeEnrolled');
    this.studentNameInput = page.getByTestId('studentName');
    this.orderBySelect = page.getByTestId('orderBy');
    this.sortOrderSelect = page.getByTestId('sortOrder');
    this.addSortButton = page.getByTestId('addSort');
    this.searchButton = page.getByTestId('outerSearchButton');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    // TODO(test-id): third-party widget (Flexigrid) renders rows without data-testid
    this.firstResultRow = page.getByTestId('flexGrid').locator('tbody tr').first();
    // TODO(test-id): third-party widget (Flexigrid) delete link lacks id/data-testid
    this.firstRowDeleteLink = this.firstResultRow.locator('a.ajaxDelete');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.studentNumberInput.waitFor({ state: 'visible' });
  }

  async waitForResults(): Promise<void> {
    await this.firstResultRow.waitFor({ state: 'visible', timeout: TIMEOUTS.long });
  }

  async openDetailedSearch(): Promise<void> {
    await this.openDetailedSearchButton.click();
  }

  async closeDetailedSearch(): Promise<void> {
    await this.closeDetailedSearchButton.click();
  }

  async searchByStudentId(studentId: string): Promise<void> {
    await this.studentNumberInput.fill(studentId);
    await this.searchButton.click();
  }

  async setSort(orderBy: string, sortOrder: 'ASC' | 'DESC'): Promise<void> {
    await this.orderBySelect.selectOption(orderBy);
    await this.sortOrderSelect.selectOption(sortOrder);
  }

  /**
   * Returns the locator for a specific navigation action link in the first graduate row.
   */
  getFirstRowAction(action: GraduateRowAction): Locator {
    // TODO(test-id): third-party widget (Flexigrid) action links lack id/data-testid
    return this.firstResultRow.locator(`a[href*="${ROW_ACTION_HREF_PART[action]}"]`);
  }

  async triggerFirstRowAction(action: GraduateRowAction): Promise<void> {
    await this.getFirstRowAction(action).click({ timeout: TIMEOUTS.long * 2 });
  }
}
