import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Вхід до системи', () => {
  // тести входу немають успадковувати збережену сесію
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('користувач із коректними даними потрапляє до каталогу', { tag: '@smoke' }, async ({
    page, loginPage,
  }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(loginPage.error).toBeHidden();
  });

  test('заблокований користувач отримує повідомлення про помилку', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);

    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({ loginPage }) => {
    await loginPage.loginAs('', '');

    await expect(loginPage.error).toContainText(/Username is required/i);
  });
});
