import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

// Варіант 3: сторінка огляду замовлення, перевірка суми, податку
// й загальної вартості відносно доданих товарів
const TAX_RATE = 0.08;
const roundCents = (n: number) => Math.round(n * 100) / 100;

const BASKETS: { title: string; products: string[] }[] = [
  { title: 'один товар', products: ['Sauce Labs Backpack'] },
  {
    title: 'три товари',
    products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie'],
  },
  {
    title: 'увесь каталог',
    products: [
      'Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)',
    ],
  },
];

test.describe('Огляд замовлення', () => {
  for (const basket of BASKETS) {
    test(`підсумки відповідають доданим товарам: ${basket.title}`, async ({
      inventoryPage, cartPage, checkoutPage, overviewPage,
    }) => {
      const catalogPrices: number[] = [];
      await test.step('Додати товари кошика до замовлення', async () => {
        for (const name of basket.products) {
          const card = inventoryPage.product(name);
          catalogPrices.push(await card.priceValue());
          await card.addToCart();
        }
      });

      await test.step('Перейти до огляду замовлення', async () => {
        await inventoryPage.header.openCart();
        await cartPage.checkout();
        await checkoutPage.fillCustomer(makeCustomer());
      });

      const expectedSubtotal = roundCents(catalogPrices.reduce((a, b) => a + b, 0));
      const expectedTax = roundCents(expectedSubtotal * TAX_RATE);

      await test.step('Звірити позиції замовлення з каталогом', async () => {
        expect((await overviewPage.itemNames()).sort()).toEqual([...basket.products].sort());
        expect((await overviewPage.itemPrices()).sort()).toEqual([...catalogPrices].sort());
      });

      await test.step('Звірити суму, податок і загальну вартість', async () => {
        expect(await overviewPage.summary.subtotal()).toBeCloseTo(expectedSubtotal, 2);
        expect(await overviewPage.summary.tax()).toBeCloseTo(expectedTax, 2);
        expect(await overviewPage.summary.total()).toBeCloseTo(expectedSubtotal + expectedTax, 2);
      });
    });
  }

  test('видалення позиції з кошика зменшує суму в огляді', async ({
    inventoryPage, cartPage, checkoutPage, overviewPage,
  }) => {
    const kept = inventoryPage.product('Sauce Labs Fleece Jacket');
    const keptPrice = await kept.priceValue();
    await kept.addToCart();
    await inventoryPage.product('Sauce Labs Backpack').addToCart();

    await inventoryPage.header.openCart();
    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());

    expect(await overviewPage.itemNames()).toEqual(['Sauce Labs Fleece Jacket']);
    expect(await overviewPage.summary.subtotal()).toBeCloseTo(keptPrice, 2);
    expect(await overviewPage.summary.total()).toBeCloseTo(
      keptPrice + roundCents(keptPrice * TAX_RATE), 2,
    );
  });
});
