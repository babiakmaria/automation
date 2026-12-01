import { test, expect } from './fixtures';

test.describe('Діалоги JavaScript', () => {
  test('просте повідомлення', async ({ page, alertsPage }) => {
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });

    await alertsPage.trigger('alert');

    await expect(alertsPage.result).toHaveText('You successfully clicked an alert');
  });

  test('скасування підтвердження', async ({ page, alertsPage }) => {
    page.once('dialog', (dialog) => dialog.dismiss());

    await alertsPage.trigger('confirm');

    await expect(alertsPage.result).toHaveText('You clicked: Cancel');
  });

  test('введення значення у запиті', async ({ page, alertsPage }) => {
    page.once('dialog', (dialog) => dialog.accept('Тестове значення'));

    await alertsPage.trigger('prompt');

    await expect(alertsPage.result).toHaveText('You entered: Тестове значення');
  });
});
