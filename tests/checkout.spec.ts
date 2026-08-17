// checkout.spec.ts
//
// Contains the end-to-end purchase test for SauceDemo.
//
// This test combines all four Page Objects to simulate a complete
// customer journey from login through to successful order confirmation.
//
// It also places assertions at important points in the journey so we
// verify that each critical stage has worked before continuing.

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


// End-to-end test covering the complete purchase journey.
test('user can complete a purchase', async ({ page }) => {

  // Create all Page Objects required for the journey.
  // They all use the same browser page because the customer
  // moves through each area within the same session.
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);


  // Step 1: Navigate to SauceDemo and log in.
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');


  // Step 2: Add the backpack to the shopping cart.
  await inventoryPage.addBackpackToCart();

  // Checkpoint:
  // Verify the cart shows one item before continuing.
  await expect(inventoryPage.cartBadge).toHaveText('1');


  // Step 3: Open the cart.
  await inventoryPage.openCart();

  // Checkpoint:
  // Verify that the correct product is actually inside the cart.
  await expect(cartPage.productName)
    .toHaveText('Sauce Labs Backpack');


  // Step 4: Start the checkout process.
  await cartPage.checkout();


  // Step 5: Enter the customer details.
  //
  // These three values are passed into the parameters defined
  // in CheckoutPage.enterCustomerDetails().
  await checkoutPage.enterCustomerDetails(
    'Alex',
    'Tester',
    'DN18 5AA'
  );


  // Step 6: Continue to the checkout overview.
  await checkoutPage.continue();


  // Step 7: Finish the order.
  await checkoutPage.finishOrder();


  // Final assertion:
  // Verify that the application confirms the order was completed successfully.
  await expect(checkoutPage.confirmationMessage)
    .toHaveText('Thank you for your order!');

});