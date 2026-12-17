import { test, expect } from '@playwright/test';

test('user can log in and add a backpack to the cart', async ({ page }) => {
  // Arrange: open the site
  await page.goto('https://www.saucedemo.com/');

  // Act: log in
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Assert: we reached the Products page
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');

  // Act: add the backpack to the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Assert: the cart icon shows 1 item
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // Act: open the cart
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Assert: the backpack is in the cart
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
});