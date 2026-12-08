import { type Page, type Locator } from '@playwright/test';

export type DialogKind = 'alert' | 'confirm' | 'prompt';

export class AlertsPage {
  readonly result: Locator;
  private readonly buttons: Record<DialogKind, Locator>;

  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
    this.buttons = {
      alert: page.getByRole('button', { name: 'Click for JS Alert' }),
      confirm: page.getByRole('button', { name: 'Click for JS Confirm' }),
      prompt: page.getByRole('button', { name: 'Click for JS Prompt' }),
    };
  }

  async open(): Promise<void> {
    await this.page.goto('/javascript_alerts');
  }

  async trigger(kind: DialogKind): Promise<void> {
    await this.buttons[kind].click();
  }
}
