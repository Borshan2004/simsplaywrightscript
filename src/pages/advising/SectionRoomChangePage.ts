import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { NavbarComponent } from '@components/NavbarComponent';
import { ROUTES } from '@config/routes';

export class SectionRoomChangePage extends BasePage {
  // === ZONE 1: Composed Reusable Components ===
  readonly navbar: NavbarComponent;

  // === ZONE 2: Stable ID Locators ONLY ===
  readonly searchForm: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page, ROUTES.sectionRoomChange);
    this.navbar = new NavbarComponent(page, 'navbar');
    this.searchForm = page.getByTestId('rc-search');
    this.semesterSelect = page.getByTestId('rc-semester');
    this.courseInput = page.getByTestId('rc-course');
    this.sectionInput = page.getByTestId('rc-section');
    // TODO(test-id): missing id/data-testid on submit button in SIMS Section Room Change
    this.searchButton = this.searchForm.locator('button[type="submit"]');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions here) ===
  async waitForReady(): Promise<void> {
    await this.searchForm.waitFor({ state: 'visible' });
  }

  async searchSections(course: string, section: string): Promise<number | null> {
    const optionCount = await this.semesterSelect.locator('option').count();
    await this.courseInput.fill(course);
    await this.sectionInput.fill(section);
    if (optionCount > 0) {
      await this.selectFirstValidOption(this.semesterSelect);
      const [response] = await Promise.all([
        this.page.waitForResponse((res) => res.url().includes('/common/searchsectionroom'), {
          timeout: 60_000,
        }),
        this.searchButton.click({ timeout: 60_000 }),
      ]);
      await this.page.waitForLoadState('domcontentloaded', { timeout: 60_000 });
      return response.status();
    }
    return null;
  }
}
