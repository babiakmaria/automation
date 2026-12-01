import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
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
