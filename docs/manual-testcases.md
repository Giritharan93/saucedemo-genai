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



