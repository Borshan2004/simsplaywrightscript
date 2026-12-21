import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class FacultyListPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly resultsContainer: Locator;
  readonly facultyCodeInput: Locator;
  readonly openDetailedSearchButton: Locator;
  readonly closeDetailedSearchButton: Locator;
  readonly facultyNameInput: Locator;
  readonly departmentSelect: Locator;
  readonly orderBySelect: Locator;
  readonly sortOrderSelect: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.faculties);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.resultsContainer = page.getByTestId('flexiGridOuterDiv');
    this.facultyCodeInput = page.getByTestId('facultyCode');
    this.openDetailedSearchButton = page.getByTestId('openExtra');
    this.closeDetailedSearchButton = page.getByTestId('closeExtra');
    this.facultyNameInput = page.getByTestId('Name');
    this.departmentSelect = page.getByTestId('departmentCodeName');
    this.orderBySelect = page.getByTestId('orderBy');
    this.sortOrderSelect = page.getByTestId('sortOrder');
    this.searchButton = page.getByTestId('outerSearchButton');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.resultsContainer.waitFor({ state: 'visible' });
  }

  async filterByFacultyCode(
    code: string,
    orderBy = 'facultyCode',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<void> {
    await this.openDetailedSearchButton.click();
    await this.orderBySelect.selectOption(orderBy);
    await this.sortOrderSelect.selectOption(sortOrder);
    await this.facultyCodeInput.fill(code);
    await this.searchButton.click();
  }
}
