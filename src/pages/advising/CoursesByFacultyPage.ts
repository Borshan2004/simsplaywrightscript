import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class CoursesByFacultyPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly departmentCodeSelect: Locator;
  readonly courseCodeSelect: Locator;
  readonly facultyInitialSelect: Locator;
  readonly semesterCodeSelect: Locator;

  constructor(page: Page) {
    super(page, ROUTES.coursesByFaculty);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.departmentCodeSelect = page.getByTestId('departmentCode');
    this.courseCodeSelect = page.getByTestId('courseCode');
    this.facultyInitialSelect = page.getByTestId('facultyInitial');
    this.semesterCodeSelect = page.getByTestId('semesterCode');
  }

  async waitForReady(): Promise<void> {
    await this.departmentCodeSelect.waitFor({ state: 'visible' });
  }
}
