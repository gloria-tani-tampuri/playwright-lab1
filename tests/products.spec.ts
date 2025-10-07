import { test, expect } from '../fixtures/test-setup';
import { TestHelpers } from '../utils/test-helpers';

test.describe('Product Tests', () => {
  test.beforeEach(async ({ loginPage, productPage, testData }) => {
    const user = testData.users.validUsers.standard;
    await loginPage.navigateTo('/');
    await loginPage.login(user.username, user.password);
  });

  test('TC-004: Sort products by price low to high', async ({ productPage }) => {
    await productPage.sortProducts('lohi');
    const prices = await productPage.getProductPrices();
    
    const isSorted = TestHelpers.verifySorting(prices, 'asc');
    expect(isSorted).toBe(true);
  });

  test('TC-005: Sort products by price high to low', async ({ productPage }) => {
    await productPage.sortProducts('hilo');
    const prices = await productPage.getProductPrices();
    
    const isSorted = TestHelpers.verifySorting(prices, 'desc');
    expect(isSorted).toBe(true);
  });

  test('TC-006: Add single item to cart', async ({ productPage }) => {
    await productPage.addProductToCart('Sauce Labs Backpack');
    await productPage.verifyCartItemCount(1);
  });

  test('TC-007: Add multiple items to cart', async ({ productPage }) => {
    await productPage.addProductToCart('Sauce Labs Backpack');
    await productPage.addProductToCart('Sauce Labs Bike Light');
    await productPage.verifyCartItemCount(2);
  });
});