class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = '#user-name';
    this.password = '#password';
    this.loginBtn = '#login-button';
    this.inventoryList = '.inventory_list';
    this.error = '[data-test="error"]';
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(user, pass) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginBtn);
  }

  async isLoggedIn() {
    // Wait for inventory list to be visible after login
    try {
      await this.page.waitForSelector(this.inventoryList, { timeout: 5000 });
      return true;
    } catch (error) {
      return false;
    }
  }

  async getErrorMessage() {
    if (await this.page.locator(this.error).isVisible()) {
      return await this.page.textContent(this.error);
    }
    return null;
  }
}
module.exports = { LoginPage };
