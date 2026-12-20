import { test as base } from '@playwright/test';
import { DashboardPage } from '@pages/DashboardPage';
import { LoginPage } from '@pages/LoginPage';
import { StudentsPage } from '@pages/StudentsPage';

export interface PageFixtures {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  studentsPage: StudentsPage;
}

export const pagesTest = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  studentsPage: async ({ page }, use) => {
    await use(new StudentsPage(page));
  },
});
