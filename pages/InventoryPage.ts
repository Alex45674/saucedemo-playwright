// InventoryPage.ts
//
// Page Object for the SauceDemo inventory/products page.
//
// Stores the cart-related elements used by our tests and provides
// reusable actions for adding/removing the backpack and opening the cart.

import { Page, Locator } from '@playwright/test';

export class InventoryPage {

  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // "." is a CSS class selector.
    // This finds the element with the class "shopping_cart_badge".
    this.cartBadge = page.locator('.shopping_cart_badge');

    // Finds the shopping cart link using its CSS class.
    this.cartLink = page.locator('.shopping_cart_link');
  }


  // Add the Sauce Labs Backpack to the cart.
  async addBackpackToCart() {

    // [data-test="..."] is a CSS attribute selector.
    // It finds the element whose data-test attribute has this exact value.
    await this.page
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();
  }

  // Remove the Sauce Labs Backpack from the cart.
  async removeBackpackFromCart() {
    await this.page
      .locator('[data-test="remove-sauce-labs-backpack"]')
      .click();
  }

  // Open the shopping cart.
  async openCart() {

    // Reuses the cartLink Locator created in the constructor.
    await this.cartLink.click();
  }
}