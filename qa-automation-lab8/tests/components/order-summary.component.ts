import { type Locator } from '@playwright/test';

// Блок підсумків на сторінці огляду замовлення (checkout-step-two)
export class OrderSummary {
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;

  constructor(readonly root: Locator) {
    this.subtotalLabel = root.locator('.summary_subtotal_label');
    this.taxLabel = root.locator('.summary_tax_label');
    this.totalLabel = root.locator('.summary_total_label');
  }

  async subtotal(): Promise<number> {
    return OrderSummary.amount(this.subtotalLabel);
  }

  async tax(): Promise<number> {
    return OrderSummary.amount(this.taxLabel);
  }

  async total(): Promise<number> {
    return OrderSummary.amount(this.totalLabel);
  }

  // "Item total: $29.99" -> 29.99
  private static async amount(label: Locator): Promise<number> {
    const text = await label.innerText();
    const match = text.match(/\$(\d+(?:\.\d+)?)/);
    if (!match) throw new Error(`Не вдалося прочитати суму з тексту "${text}"`);
    return Number(match[1]);
  }
}
