import { Page, Locator } from '@playwright/test';

export class InventoryPage {

  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addBackpackToCart() {
    await this.page
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
  }

  async removeBackpackFromCart() {
    await this.page
      .locator('[data-test="remove-sauce-labs-backpack"]')
      .click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}