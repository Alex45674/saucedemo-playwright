// cart.spec.ts
//
// Contains the automated tests for SauceDemo shopping cart behaviour.
//
// This file checks that:
// 1. A user can add a product to the cart.
// 2. A user can remove a product from the cart.
//
// LoginPage handles the login actions.
// InventoryPage handles the product/cart actions.
// This test file verifies that those actions produce the expected results.

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';


// Verify that adding a product updates the cart correctly.
test('user can add a product to the cart', async ({ page }) => {

  // Create the Page Objects needed for this test.
  // Both receive the same Playwright page/browser tab.
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // Add the Sauce Labs Backpack using the InventoryPage method.
  await inventoryPage.addBackpackToCart();

  // ASSERTION:
  // Verify the cart badge shows 1 after one product is added.
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();

  // ASSERTION:
  // Verify the expected product actually appears inside the cart.
  await expect(page.locator('.inventory_item_name'))
    .toContainText('Sauce Labs Backpack');

});


// Verify that removing a product updates the cart correctly.
test('user can remove a product from the cart', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // First add the backpack so there is something available to remove.
  await inventoryPage.addBackpackToCart();

  // Confirm the starting state before testing the removal.
  await expect(inventoryPage.cartBadge).toHaveText('1');

  // Remove the backpack.
  await inventoryPage.removeBackpackFromCart();

  // ASSERTION:
  // After the only product is removed, the cart badge should disappear.
  //
  // toBeHidden() checks that the matched element is no longer visible.
  await expect(inventoryPage.cartBadge).toBeHidden();

});