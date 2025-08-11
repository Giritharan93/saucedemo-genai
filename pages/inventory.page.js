class InventoryPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = '[data-test="product_sort_container"]';
    this.cartBadge = '.shopping_cart_badge';
    this.cartLink = '.shopping_cart_link';
  }

  async sortBy(optionText) {
    //await this.page.selectOption(this.sortDropdown, { label: optionText });
    // Small wait to ensure UI updates before continuing
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await this.page.waitForTimeout(500);
  }

  async addItem(itemName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: itemName });
    await item.locator('button').click();
  }

  async removeItem(itemName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: itemName });
    await item.locator('button').click();
  }

  async goToCart() {
    await this.page.click(this.cartLink);
  }

  async getAllPrices() {
    const prices = await this.page.$$eval('.inventory_item_price', els =>
      els.map(e => parseFloat(e.innerText.replace('$', '')))
    );
    return prices;
  }

  async getCartCount() {
    if (await this.page.locator(this.cartBadge).count() === 0) {
      return 0;
    }
    return parseInt(await this.page.textContent(this.cartBadge));
  }
}

module.exports = { InventoryPage };
