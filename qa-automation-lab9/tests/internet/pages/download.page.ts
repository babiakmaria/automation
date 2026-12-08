import { type Page, type Locator, type Download } from '@playwright/test';

export class DownloadPage {
  private readonly links: Locator;

  constructor(private readonly page: Page) {
    this.links = page.locator('#content a');
  }

  async open(): Promise<void> {
    await this.page.goto('/download');
  }

  async downloadFirst(): Promise<Download> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.links.first().click();
    return downloadPromise;
  }
}
