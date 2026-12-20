import { Locator, Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class TableComponent extends BaseComponent {
  // === ZONE 2: Stable ID Locators ONLY ===
  readonly searchInput: Locator;
  readonly headerRow: Locator;
  readonly rows: Locator;
  readonly emptyState: Locator;

  constructor(page: Page, rootTestId = 'data-table') {
    super(page, rootTestId);
    this.searchInput = this.root.getByTestId('table-search-input');
    this.headerRow = this.root.getByTestId('table-header-row');
    this.rows = this.root.getByTestId('table-row');
    this.emptyState = this.root.getByTestId('table-empty-state');
  }

  // === ZONE 3: Business Actions (Zero expect() assertions) ===
  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  rowByTestId(rowTestId: string): Locator {
    return this.root.getByTestId(rowTestId);
  }

  cellByTestId(cellTestId: string): Locator {
    return this.root.getByTestId(cellTestId);
  }
}
