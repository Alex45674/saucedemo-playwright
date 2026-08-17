// CartPage.ts
//
// Page Object for the SauceDemo shopping cart page.
//
// Stores the cart-page elements used by our tests and provides
// a reusable action for starting the checkout process.

import { Page, Locator } from '@playwright/test';

export class CartPage {

  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly productName: Locator;

  constructor(page: Page) {
    this.page = page;

    // Find the Checkout button using its data-test attribute.
    this.checkoutButton =
      page.locator('[data-test="checkout"]');

    // Find the product name shown in the cart using its CSS class.
    // The test uses this to verify the expected product is actually in the cart.
    this.productName =
      page.locator('.inventory_item_name');
  }

  // Start the checkout process by clicking the Checkout button.
  async checkout() {
    await this.checkoutButton.click();
  }

}