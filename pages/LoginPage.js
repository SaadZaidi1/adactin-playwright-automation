import { test } from '@playwright/test';
import { attachStepScreenshot } from '../utilities/screenshots.js';

export default class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.welcomeMessage = page.locator('.welcome_menu').first();
    this.errorMessage = page.locator('.auth_error, #username_span, #password_span');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async login(username, password) {
    await test.step('Enter username', async () => {
      await this.username.fill(username);
      await attachStepScreenshot(this.page, '01 - Username entered');
    });
    await test.step('Enter password', async () => {
      await this.password.fill(password);
      await attachStepScreenshot(this.page, '02 - Password entered');
    });
    await test.step('Click Login', async () => {
      await this.loginButton.click();
      await attachStepScreenshot(this.page, '03 - Login submitted');
    });
  }
}
