import { Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ROUTES } from '@config/routes';

/**
 * Course Reservation (`report/editcourserestriction`) currently renders a
 * server-side disabled notice ("This Feature has been disabled for") with no interactive DOM.
 */
export class CourseReservationPage extends BasePage {
  constructor(page: Page) {
    super(page, ROUTES.courseReservation);
  }

  async waitForReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
