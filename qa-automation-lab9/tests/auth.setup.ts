import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { USERS } from './data/users';

const authFile = '.auth/standard.json';

// Тег @smoke зберігає крок підготовки сесії під час запуску з --grep @smoke
setup('вхід стандартного користувача', { tag: '@smoke' }, async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(USERS.standard.username, USERS.standard.password);
  await expect(page).toHaveURL(/inventory/);
  await page.context().storageState({ path: authFile });
});
