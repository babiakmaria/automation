import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  // Явні шляхи відносно цього файлу: без них HTML-звіт потрапляє в корінь
  // пакета (каталог із package.json), а не в каталог лабораторної
  outputDir: './test-results',
  // У конвеєрі (CI=true) забороняємо test.only і даємо дві повторні спроби
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: './playwright-report' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'chromium',
      testIgnore: /internet\//,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/standard.json',
      },
      dependencies: ['setup'],
    },
    {
      // Набір лабораторної № 7 для стенду The Internet: окрема адреса,
      // без збереженого стану й зі збільшеними таймаутами повільного стенду
      name: 'the-internet',
      testDir: './tests/internet',
      timeout: 45_000,
      expect: { timeout: 10_000 },
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.INTERNET_URL ?? 'https://the-internet.herokuapp.com',
        actionTimeout: 15_000,
      },
    },
  ],
});
