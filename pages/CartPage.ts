import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Locators
  private readonly cartItems = '.cart_item';
  private readonly cartItemName = '.inventory_item_name';
  private readonly cartItemPrice = '.inventory_item_price';
  private readonly removeButtons = 'button[id*="remove"]';
  private readonly continueShoppingButton = '[data-test="continue-shopping"]';
  private readonly checkoutButton = '[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
  }

  async getCartItems(): Promise<string[]> {
    return await this.page.locator(this.cartItemName).allTextContents();
  }

  async getCartItemPrices(): Promise<number[]> {
    const prices = await this.page.locator(this.cartItemPrice).allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  async removeItem(itemName: string): Promise<void> {
    const item = this.page.locator(this.cartItems).filter({ hasText: itemName });
    await item.locator(this.removeButtons).first().click();
  }

  async continueShopping(): Promise<void> {
    await this.page.click(this.continueShoppingButton);
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.click(this.checkoutButton);
  }

  async verifyCartContainsItem(itemName: string): Promise<void> {
    const items = await this.getCartItems();
    expect(items).toContain(itemName);
  }

  async verifyCartDoesNotContainItem(itemName: string): Promise<void> {
    const items = await this.getCartItems();
    expect(items).not.toContain(itemName);
  }
}