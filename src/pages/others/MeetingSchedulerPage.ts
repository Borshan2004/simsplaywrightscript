import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class MeetingSchedulerPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly meetingForm: Locator;
  readonly toInput: Locator;
  readonly dateInput: Locator;
  readonly getFreeTimeButton: Locator;
  readonly resultContainer: Locator;

  constructor(page: Page) {
    super(page, ROUTES.meetingScheduler);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.meetingForm = page.getByTestId('frmMeeting');
    this.toInput = page.getByTestId('to');
    this.dateInput = page.getByTestId('date');
    // TODO(test-id): missing id/data-testid on Get Free Time button in SIMS Meeting Scheduler
    this.getFreeTimeButton = this.meetingForm.locator('input[onclick*="checkmeeting"]');
    this.resultContainer = page.getByTestId('resultDiv');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.meetingForm.waitFor({ state: 'visible' });
  }

  async checkFreeTime(participant: string, date: string): Promise<void> {
    await this.toInput.fill(participant);
    await this.dateInput.fill(date);
    await this.getFreeTimeButton.click();
  }
}
