import { test, expect } from '../fixtures/test-setup';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateTo('/');
  });

  test('TC-001: Valid login with standard user', async ({ loginPage, productPage, testData }) => {
    const user = testData.users.validUsers.standard;
    await loginPage.login(user.username, user.password);
    
    await expect(productPage.page).toHaveURL(/.*inventory.html/);
    await expect(productPage.page).toHaveTitle('Swag Labs');
  });

  test('TC-002: Invalid login with wrong password', async ({ loginPage, testData }) => {
    const user = testData.users.invalidUsers.invalidCreds;
    await loginPage.login(user.username, user.password);
    
    await expect(loginPage.isErrorMessageVisible()).resolves.toBe(true);
    await loginPage.verifyErrorMessage('Username and password do not match');
  });

  test('TC-003: Locked out user login attempt', async ({ loginPage, testData }) => {
    const user = testData.users.invalidUsers.locked;
    await loginPage.login(user.username, user.password);
    
    await expect(loginPage.isErrorMessageVisible()).resolves.toBe(true);
    await loginPage.verifyErrorMessage('Sorry, this user has been locked out');
  });
});