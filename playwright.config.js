import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests',
  globalSetup: './fixtures/globalSetup.js',
  globalTeardown: './fixtures/globalTeardown.js',
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  outputDir: 'test-results',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }]
  ],
  use: {
    baseURL: process.env.APP_URL || 'https://adactinhotelapp.com',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: true
  },
  projects: [
    {
      name: 'chromium',
      testMatch: '**/ui/**/*.spec.js',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      testMatch: '**/ui/**/*.spec.js',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      testMatch: '**/ui/**/*.spec.js',
      use: { ...devices['Desktop Safari'] }
    },
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js'
    }
  ]
});
