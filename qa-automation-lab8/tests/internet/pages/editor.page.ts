import { type Page, type Locator } from '@playwright/test';

export class EditorPage {
  readonly editor: Locator;

  constructor(private readonly page: Page) {
    this.editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
  }

  async open(): Promise<void> {
    await this.page.goto('/iframe');
  }

  async replaceText(text: string): Promise<void> {
    // TinyMCE завантажує початковий вміст асинхронно; якщо почати введення
    // раніше, редактор перезапише вже набраний текст
    await this.editor.filter({ hasText: 'Your content goes here.' }).waitFor();
    await this.editor.click();
    await this.editor.press('ControlOrMeta+A');
    await this.editor.pressSequentially(text);
  }
}
