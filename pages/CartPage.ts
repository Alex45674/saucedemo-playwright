import { Page, Locator } from '@playwright/test';

export class CartPage {

  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly productName: Locator;

  constructor(page: Page) {
    this.page = page;

    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.productName = page.locator('.inventory_item_name');
  }

  async checkout() {
    await this.checkoutButton.click();
  }

}