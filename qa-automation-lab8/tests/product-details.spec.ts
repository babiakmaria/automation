import { test, expect } from './fixtures';

test.describe('Сторінка товару', () => {
  test('перехід за назвою: дані сторінки товару збігаються з каталогом', async ({
    page, inventoryPage, productDetailsPage,
  }) => {
    const card = inventoryPage.product('Sauce Labs Backpack');
    const item = await card.read();

    await card.openByName();

    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    await expect(productDetailsPage.name).toHaveText(item.name);
    await expect(productDetailsPage.price).toHaveText(item.price);
    await expect(productDetailsPage.description).toHaveText(item.description);
  });

  test('перехід за зображенням: дані збігаються, повернення до каталогу', async ({
    page, inventoryPage, productDetailsPage,
  }) => {
    const card = inventoryPage.product('Sauce Labs Fleece Jacket');
    const item = await card.read();

    await card.openByImage();
    await expect(productDetailsPage.name).toHaveText(item.name);
    await expect(productDetailsPage.price).toHaveText(item.price);
    await expect(productDetailsPage.description).toHaveText(item.description);

    await productDetailsPage.backToProducts();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cards).toHaveCount(6);
  });
});
