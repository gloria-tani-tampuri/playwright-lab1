import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  // Locators
  private readonly productSort = '[data-test="product-sort-container"]';
  private readonly inventoryItems = '.inventory_item';
  private readonly inventoryItemName = '.inventory_item_name';
  private readonly inventoryItemPrice = '.inventory_item_price';
  private readonly addToCartButtons = 'button[id*="add-to-cart"]';
  private readonly removeFromCartButtons = 'button[id*="remove"]';
  private readonly shoppingCartBadge = '.shopping_cart_badge';
  private readonly shoppingCartLink = '.shopping_cart_link';

  constructor(page: Page) {
    super(page);
  }

  async sortProducts(sortOption: string): Promise<void> {
    await this.page.selectOption(this.productSort, sortOption);
  }

  async getProductNames(): Promise<string[]> {
    return await this.page.locator(this.inventoryItemName).allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const prices = await this.page.locator(this.inventoryItemPrice).allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  async addProductToCart(productName: string): Promise<void> {
    const productItem = this.page.locator(this.inventoryItems).filter({ hasText: productName });
    await productItem.locator(this.addToCartButtons).first().click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const productItem = this.page.locator(this.inventoryItems).filter({ hasText: productName });
    await productItem.locator(this.removeFromCartButtons).first().click();
  }

  async getCartItemCount(): Promise<number> {
    if (await this.page.isVisible(this.shoppingCartBadge)) {
      const countText = await this.page.textContent(this.shoppingCartBadge);
      return parseInt(countText || '0');
    }
    return 0;
  }

  async goToCart(): Promise<void> {
    await this.page.click(this.shoppingCartLink);
  }

  async verifyCartItemCount(expectedCount: number): Promise<void> {
    const actualCount = await this.getCartItemCount();
    expect(actualCount).toBe(expectedCount);
  }
}