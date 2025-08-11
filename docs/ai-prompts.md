Prompt:
You are a senior Playwright automation engineer.
Convert the following Gherkin feature descriptions into Playwright JavaScript tests using the @playwright/test framework.
Use the Page Object Model with the following page classes: LoginPage, InventoryPage, CartPage, and CheckoutPage.

Rules:

Keep tests modular and readable.

Match the step wording to actual selectors from the SauceDemo site.

Include positive and negative/edge case scenarios.

Reuse common login logic in a helper method inside LoginPage.

Add expect assertions for each “Then” step.

Avoid hardcoded waits; use await expect(locator).toBeVisible() instead.

Ensure tests run independently (log in before each test if needed).

Do not include unused imports or variables.

Gherkin Features:

Feature 1: Successful Purchase Flow
Scenario: Valid user logs in, adds two products to cart, checks out successfully.
Given the user is on the SauceDemo login page
And the user has valid credentials "standard_user" and "secret_sauce"
When the user logs in
And adds "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
And proceeds to checkout
And enters "John" as first name, "Doe" as last name, and "12345" as postal code
And completes the purchase
Then the confirmation message "THANK YOU FOR YOUR ORDER" is displayed
And the cart is empty after purchase

Negative / Edge Cases:
Scenario: Invalid login
Given the user is on the SauceDemo login page
When the user logs in with username "invalid_user" and password "wrong_pass"
Then an error message is displayed: "Epic sadface: Username and password do not match any user in this service"

Scenario: Checkout with missing postal code
Given the user is logged in and has items in the cart
When the user proceeds to checkout without entering postal code
Then a validation error is displayed

Feature 2: Product Sorting and Removing Item
Scenario: Sort products by price low to high, add the cheapest product to cart, and remove it.
Given the user is logged in on the inventory page
When the user sorts products by "Price (low to high)"
Then the first product price is the lowest price in the list
When the user adds the cheapest product to the cart
And then removes it from the cart
Then the cart shows 0 items

Negative / Edge Cases:
Scenario: Sort by Name Z to A
Given the user is logged in on the inventory page
When the user sorts products by "Name (Z to A)"
Then the first product name is lexicographically last

Scenario: Remove from empty cart
Given the user is logged in on the inventory page
When the user attempts to remove an item from an empty cart
Then the cart count remains 0

Output:

One JavaScript test file per feature.

Each scenario implemented as a separate test() function.

All selectors verified against SauceDemo’s live site.

Proper expect checks for each step.

Response:
// tests/purchase.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const InventoryPage = require('../pages/inventory.page');
const CartPage = require('../pages/cart.page');
const CheckoutPage = require('../pages/checkout.page');

test.describe('Feature 1: Successful Purchase Flow', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Valid user logs in, adds two products, and completes purchase', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
    await checkoutPage.finishCheckout();

    await expect(checkoutPage.confirmationMessage).toHaveText('THANK YOU FOR YOUR ORDER');
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('Invalid login shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('invalid_user', 'wrong_pass');
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });

  test('Checkout without postal code shows validation error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCheckoutForm('John', 'Doe', '');
    await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
  });
});
-----
With inline commands,i have updated scripts 