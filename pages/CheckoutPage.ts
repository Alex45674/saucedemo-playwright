// CheckoutPage.ts
//
// Page Object for the SauceDemo checkout process.
//
// Stores the customer-details fields, checkout buttons and confirmation
// message, and provides reusable actions for entering customer information,
// continuing through checkout and finishing the order.

import { Page, Locator } from '@playwright/test';

export class CheckoutPage {

  readonly page: Page;

  // Customer information fields.
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;

  // Buttons used to move through the checkout process.
  readonly continueButton: Locator;
  readonly finishButton: Locator;

  // Message shown after the order has been completed successfully.
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Find the customer detail fields using their data-test attributes.
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');

    // Find the buttons used to continue and finish checkout.
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');

    // Find the final order confirmation heading using its CSS class.
    this.confirmationMessage = page.locator('.complete-header');
  }


  // Reusable method for entering all customer details at once.
  //
  // This method accepts three parameters.
  // Each ": string" means TypeScript expects text to be passed in.
  async enterCustomerDetails(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {

    // Fill each input using the values passed into the method.
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }


  // Continue from the customer-details page to the checkout overview.
  async continue() {
    await this.continueButton.click();
  }


  // Complete the order from the checkout overview page.
  async finishOrder() {
    await this.finishButton.click();
  }

} 