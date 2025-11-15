class InventoryPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('[data-test="inventory-item"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async addFirstProductToCart() {
    const firstProduct = this.products.first();
    const productName = await firstProduct.locator('[data-test="inventory-item-name"]').textContent();
    await firstProduct.locator('button').click();
    return productName;
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = InventoryPage;