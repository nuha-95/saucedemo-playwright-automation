class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
  }

  async getProductNames() {
    const names = [];
    const count = await this.cartItems.count();
    for (let i = 0; i < count; i++) {
      const name = await this.cartItems.nth(i).locator('[data-test="inventory-item-name"]').textContent();
      names.push(name);
    }
    return names;
  }
}

module.exports = CartPage;