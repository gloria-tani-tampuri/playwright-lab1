import { test, expect } from '../fixtures/test-setup';
import { TestHelpers } from '../utils/test-helpers';

test.describe('Checkout Tests', () => {
  test.beforeEach(async ({ loginPage, productPage, cartPage, testData }) => {
    const user = testData.users.validUsers.standard;
    await loginPage.navigateTo('/');
    await loginPage.login(user.username, user.password);
    
    await productPage.addProductToCart('Sauce Labs Backpack');
    await productPage.addProductToCart('Sauce Labs Bike Light');
    await productPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('TC-010: Checkout with valid information', async ({ checkoutPage, testData }) => {
    const checkoutInfo = testData.checkout.validCheckout;
    await checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();
    
    await checkoutPage.verifySuccessMessage('Thank you for your order');
  });

  test('TC-011: Price validation in checkout summary', async ({ checkoutPage, testData }) => {
    const checkoutInfo = testData.checkout.validCheckout;
    await checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutPage.continueToOverview();
    
    const itemPrices = [29.99, 9.99]; 
    const expectedTotals = TestHelpers.calculateExpectedTotal(itemPrices);
    const actualTotals = await checkoutPage.getSummaryPrices();
    
    await TestHelpers.verifyPricesMatch(actualTotals, expectedTotals);
  });

  test('TC-012: Checkout with missing postal code', async ({ checkoutPage, testData }) => {
    const checkoutInfo = testData.checkout.invalidCheckout;
    await checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode
    );
    await checkoutPage.continueToOverview();
    
    await checkoutPage.verifyErrorMessage('Postal Code');
  });
});