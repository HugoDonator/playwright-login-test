const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Tests', () => {

  test('Successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      'tomsmith',
      'SuperSecretPassword!'
    );

    await expect(page).toHaveURL(/secure/);

    await expect(loginPage.flashMessage)
      .toContainText(
        'You logged into a secure area!'
      );
  });

  test('Invalid username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      'wrongUser',
      'SuperSecretPassword!'
    );

    await expect(page).toHaveURL(/login/);

    await expect(loginPage.flashMessage)
      .toContainText(
        'Your username is invalid!'
      );
  });

  test('Invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      'tomsmith',
      'wrongPassword'
    );

    await expect(page).toHaveURL(/login/);

    await expect(loginPage.flashMessage)
      .toContainText(
        'Your password is invalid!'
      );
  });

});