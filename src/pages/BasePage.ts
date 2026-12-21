import { Locator, Page } from '@playwright/test';
import { resolveRoute } from '@config/routes';

export abstract class BasePage {
  readonly page: Page;
  readonly url: string;

  constructor(page: Page, url: string) {
    this.page = page;
    this.url = url;
  }

  async goto(): Promise<void> {
    await this.page.goto(resolveRoute(this.url), { waitUntil: 'domcontentloaded' });
    await this.waitForReady();
  }

  /**
   * Selects the first non-placeholder option from a <select> locator and returns its value.
   */
  async selectFirstValidOption(select: Locator): Promise<string> {
    const values = await select.locator('option').evaluateAll((options) =>
      options.map((opt) => ({
        value: (opt as HTMLOptionElement).value,
        text: (opt as HTMLOptionElement).textContent?.trim() ?? '',
      })),
    );
    const candidate = values.find(
      ({ value, text }) =>
        value !== '' &&
        value !== '0' &&
        !/^[-]+/.test(text) &&
        !/^--/.test(value) &&
        !/^select\b/i.test(text) &&
        !/^choose\b/i.test(text) &&
        !/^please select\b/i.test(text),
    );
    if (!candidate) {
      throw new Error('No non-placeholder option found in select element');
    }
    if (await select.isVisible()) {
      await select.selectOption(candidate.value);
    } else {
      // Chosen jQuery selects hide the native <select>; update value and notify listeners.
      await select.evaluate((el, val) => {
        const sel = el as HTMLSelectElement;
        sel.value = val;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }, candidate.value);
    }
    return candidate.value;
  }

  /**
   * Attaches a synthetic in-memory CSV file to a file input locator.
   */
  async attachSampleCsv(
    fileInput: Locator,
    fileName = 'sample.csv',
    content = 'id,value\n1000001,sample\n',
  ): Promise<void> {
    await fileInput.setInputFiles({
      name: fileName,
      mimeType: 'text/csv',
      buffer: Buffer.from(content, 'utf8'),
    });
  }

  /**
   * Clicks a submit trigger and awaits the matching POST response and DOM load (up to 60s).
   */
  async submitAndAwaitPost(trigger: Locator, urlPart?: string): Promise<number> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (res) => res.request().method() === 'POST' && (!urlPart || res.url().includes(urlPart)),
        { timeout: 60_000 },
      ),
      trigger.click({ timeout: 60_000 }),
    ]);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 60_000 });
    return response.status();
  }

  /**
   * Clicks a submit trigger targeting a new tab/popup, awaits the POST response, and closes the popup.
   */
  async submitAndAwaitPopupPost(trigger: Locator, urlPart: string): Promise<number> {
    const [response, popup] = await Promise.all([
      this.page.context().waitForEvent('response', {
        predicate: (res) => res.request().method() === 'POST' && res.url().includes(urlPart),
        timeout: 60_000,
      }),
      this.page.context().waitForEvent('page', { timeout: 60_000 }),
      trigger.click({ timeout: 60_000 }),
    ]);
    if (!popup.isClosed()) {
      await popup.close();
    }
    return response.status();
  }

  abstract waitForReady(): Promise<void>;
}
