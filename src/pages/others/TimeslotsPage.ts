import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class TimeslotsPage extends BasePage {
  readonly navbar: NavbarComponent;
  readonly addTimeslotContainer: Locator;
  readonly timeslotListContainer: Locator;
  readonly timeslotGrid: Locator;

  constructor(page: Page) {
    super(page, ROUTES.timeslots);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.addTimeslotContainer = page.getByTestId('addTime_slot');
    this.timeslotListContainer = page.getByTestId('time_slotList');
    this.timeslotGrid = page.getByTestId('flex1');
  }

  async waitForReady(): Promise<void> {
    await this.timeslotListContainer.waitFor({ state: 'visible' });
  }
}
