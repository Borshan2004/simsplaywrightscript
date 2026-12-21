import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class TimeslotsPage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly addTimeslotContainer: Locator;
  readonly addTimeslotButton: Locator;
  readonly timeslotListContainer: Locator;
  readonly timeslotGrid: Locator;
  readonly firstResultRow: Locator;

  constructor(page: Page) {
    super(page, ROUTES.timeslots);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.addTimeslotContainer = page.getByTestId('addTime_slot');
    // TODO(test-id): missing id/data-testid on Add Time Slot link in SIMS Timeslots
    this.addTimeslotButton = this.addTimeslotContainer.locator('a[href*="time_slot/update"]');
    this.timeslotListContainer = page.getByTestId('time_slotList');
    this.timeslotGrid = page.getByTestId('flex1');
    // TODO(test-id): third-party widget (Flexigrid) renders rows without data-testid
    this.firstResultRow = this.timeslotGrid.locator('tbody tr').first();
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.timeslotListContainer.waitFor({ state: 'visible' });
  }
}
