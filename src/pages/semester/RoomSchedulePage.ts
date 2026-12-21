import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class RoomSchedulePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly mainContainer: Locator;
  readonly scheduleForm: Locator;
  readonly semesterSelect: Locator;
  readonly editButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.roomSchedule);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.mainContainer = page.getByTestId('main-container');
    // TODO(test-id): missing id/data-testid on semester select and Edit button in SIMS Room Schedule
    this.scheduleForm = this.mainContainer.locator('form[action*="semesterroomschedule"]');
    this.semesterSelect = this.scheduleForm.locator('select[name="semester"]');
    this.editButton = this.scheduleForm.locator('input[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.mainContainer.waitFor({ state: 'visible' });
  }

  async openScheduleForFirstSemester(): Promise<string> {
    const semester = await this.selectFirstValidOption(this.semesterSelect);
    await this.editButton.click({ timeout: 60_000 });
    return semester;
  }
}
