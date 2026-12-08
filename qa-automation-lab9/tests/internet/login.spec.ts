import { test, expect } from './fixtures';
import { VALID_USER, makeCredentials } from './data';

// Варіант 3 лабораторної № 7: вхід із коректними та некоректними даними,
// перевірка тексту повідомлення та наявності кнопки виходу
test.describe('Вхід до захищеної області', () => {
  test('коректні дані відкривають захищену область із кнопкою виходу', async ({
    page, secureLoginPage,
  }) => {
    await secureLoginPage.loginAs(VALID_USER.username, VALID_USER.password);

    await expect(page).toHaveURL(/\/secure$/);
    await expect(secureLoginPage.flash).toContainText('You logged into a secure area!');
    await expect(secureLoginPage.flash).toHaveClass(/success/);
    await expect(secureLoginPage.logoutLink).toBeVisible();

    await secureLoginPage.logout();
    await expect(page).toHaveURL(/\/login$/);
    await expect(secureLoginPage.flash).toContainText('You logged out of the secure area!');
  });

  const invalidCases = [
    {
      name: 'неправильний пароль',
      credentials: () => makeCredentials({ username: VALID_USER.username }),
      message: 'Your password is invalid!',
    },
    {
      name: 'неіснуючий користувач',
      credentials: () => makeCredentials({ password: VALID_USER.password }),
      message: 'Your username is invalid!',
    },
  ];

  for (const c of invalidCases) {
    test(`некоректні дані (${c.name}) залишають на сторінці входу без кнопки виходу`, async ({
      page, secureLoginPage,
    }) => {
      const { username, password } = c.credentials();
      await secureLoginPage.loginAs(username, password);

      await expect(page).toHaveURL(/\/login$/);
      await expect(secureLoginPage.flash).toContainText(c.message);
      await expect(secureLoginPage.flash).toHaveClass(/error/);
      await expect(secureLoginPage.logoutLink).toHaveCount(0);
    });
  }
});
