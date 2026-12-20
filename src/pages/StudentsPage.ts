import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ROUTES } from '@config/routes';

export class StudentsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;
  readonly resultsTable: TableComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly studentNumberInput: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly closeDetailedSearchButton: Locator;
  readonly currentStatusSelect: Locator;
  readonly departmentSelect: Locator;
  readonly entryTermSelect: Locator;
  readonly degreeEnrolledSelect: Locator;
  readonly studentNameInput: Locator;
  readonly totalCreditPassedInput: Locator;
  readonly currentCgpaMinInput: Locator;
  readonly currentCgpaMaxInput: Locator;
  readonly maxCgpaInput: Locator;
  readonly orderBySelect: Locator;
  readonly sortOrderSelect: Locator;
  readonly addSortButton: Locator;
  readonly searchButton: Locator;
  readonly resultsContainer: Locator;

  constructor(page: Page) {
    super(page, ROUTES.students);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsTable = new TableComponent(page, 'flexGrid');

    this.studentNumberInput = page.getByTestId('studentNumber');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.closeDetailedSearchButton = page.getByTestId('closeExtra');
    this.currentStatusSelect = page.getByTestId('currentStatus');
    this.departmentSelect = page.getByTestId('studentDepartment');
    this.entryTermSelect = page.getByTestId('entryTerm');
    this.degreeEnrolledSelect = page.getByTestId('degreeEnrolled');
    this.studentNameInput = page.getByTestId('studentName');
    this.totalCreditPassedInput = page.getByTestId('totalCreditPassed');
    this.currentCgpaMinInput = page.getByTestId('currentCGPA');
    this.currentCgpaMaxInput = page.getByTestId('currentCGPAMax');
    this.maxCgpaInput = page.getByTestId('maxCGPA');
    this.orderBySelect = page.getByTestId('orderBy');
    this.sortOrderSelect = page.getByTestId('sortOrder');
    this.addSortButton = page.getByTestId('addSort');
    this.searchButton = page.getByTestId('outerSearchButton');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.studentNumberInput.waitFor({ state: 'visible' });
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

  async selectDepartment(departmentValue: string): Promise<void> {
    await this.departmentSelect.selectOption(departmentValue);
  }

  async setSort(orderBy: string, sortOrder: 'ASC' | 'DESC'): Promise<void> {
    await this.orderBySelect.selectOption(orderBy);
    await this.sortOrderSelect.selectOption(sortOrder);
  }

  async submitSearch(): Promise<void> {
    await this.searchButton.click();
  }
}
