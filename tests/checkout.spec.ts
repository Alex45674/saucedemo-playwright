import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('user can complete a purchase', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addBackpackToCart();

  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();

  await expect(cartPage.productName)
    .toHaveText('Sauce Labs Backpack');

  await cartPage.checkout();

  await checkoutPage.enterCustomerDetails(
    'Alex',
    'Tester',
    'DN18 5AA'
  );

  await checkoutPage.continue();

  await checkoutPage.finishOrder();

  await expect(checkoutPage.confirmationMessage)
    .toHaveText('Thank you for your order!');

});