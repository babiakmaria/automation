import { type Page, type Locator } from '@playwright/test';

export class NewWindowPage {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('h3');
  }

  async close(): Promise<void> {
    await this.page.close();
  }
}

export class WindowsPage {
  readonly heading: Locator;
  private readonly newWindowLink: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('h3');
    this.newWindowLink = page.getByRole('link', { name: 'Click Here' });
  }

  async open(): Promise<void> {
    await this.page.goto('/windows');
  }

  async openNewWindow(): Promise<NewWindowPage> {
    const pagePromise = this.page.context().waitForEvent('page');
    await this.newWindowLink.click();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    return new NewWindowPage(newPage);
  }
}
