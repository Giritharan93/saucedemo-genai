const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { InventoryPage } = require('../pages/inventory.page');

test('Sort by price low to high, add cheapest product, and remove it', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);

  // Login
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  expect(await login.isLoggedIn()).toBeTruthy();

  // Sort by price low to high
await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
   // await this.page.waitForTimeout(500);
console.log('Sorted by price low to high');
  // Get all prices
  const prices = await inventory.getAllPrices();
  expect(prices.length).toBeGreaterThan(0);
  const cheapestPrice = prices[0];

  // Add cheapest product
  const allItems = await page.$$('.inventory_item');
  expect(allItems.length).toBeGreaterThan(0);
  console.log(`Found ${allItems.length} items in inventory`);

  // Find the item with the cheapest price and add it to the cart
  console.log(`Cheapest price is: $${cheapestPrice}`);
  console.log('Adding item with cheapest price to cart');
  for (const item of allItems) {
    const priceElement = await item.$('.inventory_item_price');
    const priceText = await priceElement.textContent();
    const priceValue = parseFloat(priceText.replace('$', ''));
    
    if (priceValue === cheapestPrice) {
      const addButton = await item.$('button');
      await addButton.click();
      console.log('Added item to cart');
      break;
    }
  }

  // Verify item was added to cart
  await inventory.goToCart();
  expect(await page.isVisible('.cart_item')).toBeTruthy();
  console.log('Item successfully added to cart');

  // Verify cart count
  //await page.goto('https://www.saucedemo.com/inventory.html');
  expect(await inventory.getCartCount()).toBeGreaterThan(0);
  console.log(`Cart count is: ${await inventory.getCartCount()}`);

  // Checkout

  // Remove item from cart
  await page.locator('[data-test="remove-sauce-labs-onesie"]').click();
  expect(await page.isVisible('.cart_item')).toBeFalsy();
  expect(await inventory.getCartCount()).toEqual(0);
  console.log('Removed item from cart');
  console.log(`Cart count is: ${await inventory.getCartCount()}`);
  
  
  // Verify cart is empty
  console.log('Cart is now empty after removal');
  
  // Verify cart count
  await page.goto('https://www.saucedemo.com/inventory.html');
  expect(await inventory.getCartCount()).toBe(0);
  console.log('Cart count is now zero after removal');
});
  
 
