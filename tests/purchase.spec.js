const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { InventoryPage } = require('../pages/inventory.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');

test('E2E: Purchase two items', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // Step 1: Login
  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  if (!(await login.isLoggedIn())) {
    console.error('Login failed:', await login.getErrorMessage());
    throw new Error('Login unsuccessful, stopping test.');
  }

  // Step 2: Add two items
  await inventory.addItem('Sauce Labs Backpack');
  await inventory.addItem('Sauce Labs Bike Light');
  expect(await inventory.getCartCount()).toBe(2);

  // Step 3: Go to cart and checkout
  await inventory.goToCart();
  await cart.checkout();

  // Step 4: Fill details and continue
  await checkout.fillDetails('John', 'Doe', '12345');
  await checkout.continue();

  // Step 5: Finish purchase and verify confirmation
  await checkout.finish();
  const confirmationMsg = await checkout.getConfirmationMessage();
  //expect(confirmationMsg).toContain('THANK YOU FOR YOUR ORDER!');
  console.log('Confirmation Message:', confirmationMsg);
  expect(confirmationMsg.toLowerCase()).toContain('thank you for your order!');
  console.log('✅ Purchase completed successfully!');
});
