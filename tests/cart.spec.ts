import { test, expect } from '../fixtures/test-setup';

test.describe('Cart Tests', () => {
  test.beforeEach(async ({ loginPage, productPage, cartPage, testData }) => {
    const user = testData.users.validUsers.standard;
    await loginPage.navigateTo('/');
    await loginPage.login(user.username, user.password);
    
    // Add items to cart for cart tests
    await productPage.addProductToCart('Sauce Labs Backpack');
    await productPage.addProductToCart('Sauce Labs Bike Light');
    await productPage.goToCart();
  });

  test('TC-008: Remove item from cart', async ({ cartPage, productPage }) => {
    await cartPage.removeItem('Sauce Labs Backpack');
    
    await cartPage.verifyCartDoesNotContainItem('Sauce Labs Backpack');
    await cartPage.verifyCartContainsItem('Sauce Labs Bike Light');
    await productPage.verifyCartItemCount(1);
  });

  test('TC-009: Continue shopping from cart', async ({ cartPage, productPage }) => {
    await cartPage.continueShopping();
    
    await expect(productPage.page).toHaveURL(/.*inventory.html/);
  });
});