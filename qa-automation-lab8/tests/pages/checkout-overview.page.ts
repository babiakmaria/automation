import { type Page, type Locator } from '@playwright/test';
import { OrderSummary } from '../components/order-summary.component';

export class CheckoutOverviewPage {
  readonly summary: OrderSummary;
  readonly items: Locator;

  constructor(private readonly page: Page) {
    this.summary = new OrderSummary(page.locator('.summary_info'));
    this.items = page.locator('.cart_item');
  }

  // allTextContents() не очікує появи елементів, тому спершу дочікуємося
  // відображення позицій, інакше можна прочитати порожній список
  private async waitForItems(): Promise<void> {
    await this.items.first().waitFor();
  }

  async itemNames(): Promise<string[]> {
    await this.waitForItems();
    return this.items.locator('.inventory_item_name').allTextContents();
  }

  async itemPrices(): Promise<number[]> {
    await this.waitForItems();
    const texts = await this.items.locator('.inventory_item_price').allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
