import { type Page, type Locator } from '@playwright/test';

export class UploadPage {
  readonly uploadedFiles: Locator;
  private readonly fileInput: Locator;
  private readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.uploadedFiles = page.locator('#uploaded-files');
    this.fileInput = page.locator('#file-upload');
    this.submit = page.locator('#file-submit');
  }

  async open(): Promise<void> {
    await this.page.goto('/upload');
  }

  async upload(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
    await this.submit.click();
  }
}
