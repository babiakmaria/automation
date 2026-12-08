import { type Page, type Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  private readonly backButton: Locator;

  constructor(private readonly page: Page) {
    // Локатори обмежено контейнером сторінки товару: елементи з тими самими
    // data-test є і в картках каталогу, тож без обмеження під час переходу
    // локатор знаходить шість назв і падає з порушенням strict mode
    const details = page.locator('.inventory_details');
    this.name = details.getByTestId('inventory-item-name');
    this.price = details.getByTestId('inventory-item-price');
    this.description = details.getByTestId('inventory-item-desc');
    this.backButton = page.getByRole('button', { name: 'Back to products' });
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
