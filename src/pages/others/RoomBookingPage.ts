import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class RoomBookingPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly bookingForm: Locator;
  readonly dateInput: Locator;
  readonly roomSelect: Locator;
  readonly startHourSelect: Locator;
  readonly requiredSoftwareInput: Locator;
  readonly resultContainer: Locator;

  constructor(page: Page) {
    super(page, ROUTES.roomBooking);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.bookingForm = page.getByTestId('frmRoomBooking');
    this.dateInput = page.getByTestId('date');
    this.roomSelect = page.getByTestId('room');
    this.startHourSelect = page.getByTestId('startHour');
    this.requiredSoftwareInput = page.getByTestId('requiredSoftware');
    this.resultContainer = page.getByTestId('resultDiv');
  }

  async waitForReady(): Promise<void> {
    await this.bookingForm.waitFor({ state: 'visible' });
  }
}
