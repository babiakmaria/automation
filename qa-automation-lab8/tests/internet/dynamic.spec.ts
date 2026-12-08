import { test, expect } from './fixtures';

test.describe('Динамічний вміст', () => {
  test('елемент з’являється після динамічного завантаження', async ({ dynamicLoadingPage }) => {
    await dynamicLoadingPage.start();

    // очікувальне твердження саме дочекається появи
    await expect(dynamicLoadingPage.finish).toBeVisible({ timeout: 15_000 });
    await expect(dynamicLoadingPage.finish).toHaveText('Hello World!');
    await expect(dynamicLoadingPage.loading).toBeHidden();
  });
});
