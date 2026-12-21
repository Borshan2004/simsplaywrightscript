import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class MeetingSchedulerPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly meetingForm: Locator;
  readonly toInput: Locator;
  readonly dateInput: Locator;
  readonly resultContainer: Locator;

  constructor(page: Page) {
    super(page, ROUTES.meetingScheduler);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.meetingForm = page.getByTestId('frmMeeting');
    this.toInput = page.getByTestId('to');
    this.dateInput = page.getByTestId('date');
    this.resultContainer = page.getByTestId('resultDiv');
  }

  async waitForReady(): Promise<void> {
    await this.meetingForm.waitFor({ state: 'visible' });
  }
}
