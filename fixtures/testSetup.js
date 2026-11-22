import { test as base, expect } from '@playwright/test';
import BasePage from '../pages/BasePage.js';
import LoginPage from '../pages/LoginPage.js';
import { attachScreenshotAfterEach } from '../utilities/screenshots.js';
import { validUser } from '../utilities/testData.js';
import { TestLogger } from '../utilities/logger.js';

export const test = base.extend({
  logger: [async ({}, use, testInfo) => {
    const logger = new TestLogger(testInfo);
    logger.info('Test started', { title: testInfo.title, project: testInfo.project.name });
    await use(logger);
    logger.info('Test finished', { status: testInfo.status });
    await logger.attach();
  }, { auto: true }],

  pageSetup: [async ({ page, logger }, use) => {
    const basePage = new BasePage(page);
    page.on('console', (message) => logger.info(`Browser console: ${message.type()}`, message.text()));
    page.on('pageerror', (error) => logger.error('Uncaught browser error', error));
    logger.info('Navigating to application');
    await basePage.navigate('/');
    await use(basePage);
  }, { auto: true }],

  authenticatedPage: async ({ page, logger }, use) => {
    const loginPage = new LoginPage(page);
    const user = validUser();
    logger.info('Authenticating test user', { username: user.username });
    await loginPage.login(user.username, user.password);
    await expect(loginPage.welcomeMessage).toContainText(user.expectedMessage);
    await use(page);
  }
});

test.afterEach(async ({ page }, testInfo) => {
  await attachScreenshotAfterEach(page, testInfo);
});

export { expect };
