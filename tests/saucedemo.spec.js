const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');

test('SauceDemo E2E Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  let storedProductName;

  await test.step('Login with standard_user', async () => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  await test.step('Add first product to cart and store product name', async () => {
    storedProductName = await inventoryPage.addFirstProductToCart();
    console.log('Product added to cart:', storedProductName);
  });

  await test.step('Navigate to cart', async () => {
    await inventoryPage.goToCart();
  });

  await test.step('Verify product name in cart matches stored name', async () => {
    const cartProductNames = await cartPage.getProductNames();
    expect(cartProductNames).toContain(storedProductName);
  });

  await test.step('Logout', async () => {
    await inventoryPage.logout();
  });
});