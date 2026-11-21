import { test, expect } from '../../fixtures/testSetup.js';
import LoginPage from '../../pages/LoginPage.js';
import loginData from '../../testdata/loginData.json' with { type: 'json' };
import { attachStepScreenshot } from '../../utilities/screenshots.js';
import { validUser } from '../../utilities/testData.js';

test.describe('Login', () => {
  test('logs in with a valid JSON-driven user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = validUser();

    await loginPage.login(user.username, user.password);

    await test.step('Verify landing page welcome message', async () => {
      await expect(loginPage.welcomeMessage).toContainText(user.expectedMessage);
      await expect(page).toHaveURL(/SearchHotel\.php/);
      await attachStepScreenshot(page, '04 - Welcome message verified');
    });
  });

  for (const data of loginData.invalidUsers) {
    test(`rejects ${data.name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.login(data.username, data.password);
      await expect(loginPage.errorMessage.filter({ hasText: data.expectedError })).toBeVisible();
    });
  }

  test('logs out an authenticated user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = validUser();
    await loginPage.login(user.username, user.password);
    await expect(loginPage.welcomeMessage).toContainText(user.expectedMessage);

    await loginPage.logoutLink.click();

    await expect(page).toHaveURL(/Logout\.php/);
    await expect(page.getByText('You have successfully logged out')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Click here to login again' })).toBeVisible();
  });
});
