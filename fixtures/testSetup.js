import { test as base, expect } from '@playwright/test';
import BasePage from '../pages/BasePage.js';
import LoginPage from '../pages/LoginPage.js';
import { attachScreenshotAfterEach } from '../utilities/screenshots.js';
import { validUser } from '../utilities/testData.js';

export const test = base.extend({
  pageSetup: [async ({ page }, use) => {
    const basePage = new BasePage(page);
    await basePage.navigate('/');
    await use(basePage);
  }, { auto: true }],

  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const user = validUser();
    await loginPage.login(user.username, user.password);
    await expect(loginPage.welcomeMessage).toContainText(user.expectedMessage);
    await use(page);
  }
});

test.afterEach(async ({ page }, testInfo) => {
  await attachScreenshotAfterEach(page, testInfo);
});

export { expect };
