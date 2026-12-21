import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class RoomBookingPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly bookingForm: Locator;
  readonly dateInput: Locator;
  readonly roomSelect: Locator;
  readonly startHourSelect: Locator;
  readonly myDashboardLink: Locator;
  readonly requiredSoftwareInput: Locator;
  readonly resultContainer: Locator;

  constructor(page: Page) {
    super(page, ROUTES.roomBooking);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.bookingForm = page.getByTestId('frmRoomBooking');
    this.dateInput = page.getByTestId('date');
    this.roomSelect = page.getByTestId('room');
    this.startHourSelect = page.getByTestId('startHour');
    // TODO(test-id): missing id/data-testid on My Dashboard link in SIMS Room Booking
    this.myDashboardLink = this.bookingForm.locator('a[href*="mybookinglist"]');
    this.requiredSoftwareInput = page.getByTestId('requiredSoftware');
    this.resultContainer = page.getByTestId('resultDiv');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.bookingForm.waitFor({ state: 'visible' });
  }

  async checkRoomAvailability(): Promise<string> {
    const room = await this.selectFirstValidOption(this.roomSelect);
    await this.selectFirstValidOption(this.startHourSelect);
    return room;
  }
}
