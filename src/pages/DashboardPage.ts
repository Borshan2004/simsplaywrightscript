import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ModalComponent } from '@components/ModalComponent';
import { NavbarComponent } from '@components/NavbarComponent';
import { TableComponent } from '@components/TableComponent';
import { ToastComponent } from '@components/ToastComponent';
import { ROUTES } from '@config/routes';

export class DashboardPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;
  readonly toast: ToastComponent;
  readonly confirmModal: ModalComponent;
  readonly coursesTable: TableComponent;

  // === ZONE 2: Stable ID Locators ONLY (All locators grouped at top) ===
  readonly welcomeHeading: Locator;
  readonly navMenu: Locator;
  readonly dashboardTable: Locator;
  readonly advisingSection: Locator;

  constructor(page: Page) {
    super(page, ROUTES.dashboard);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.toast = new ToastComponent(page);
    this.confirmModal = new ModalComponent(page);
    this.coursesTable = new TableComponent(page, 'advising-courses-table');

    this.welcomeHeading = page.getByTestId('navmenu');
    this.navMenu = page.getByTestId('navmenu');
    this.dashboardTable = page.getByTestId('dashboardTable');
    this.advisingSection = page.getByTestId('dashboard-advising-section');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.welcomeHeading.waitFor({ state: 'visible' });
  }

  async openAdvising(): Promise<void> {
    await this.navbar.openAdvising();
  }

  async logout(): Promise<void> {
    await this.navbar.logout();
  }
}
