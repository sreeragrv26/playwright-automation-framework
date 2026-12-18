import { test, expect } from '@playwright/test';

//Precondition: open the login page before every test 

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});
  
 test("locked in user check", async({page})=>{
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText(' locked out.');
 });
 test("wrong password", async({page})=>{
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong123');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match any user in this service');
 });
 test("blank username and password", async({page})=>
 {
  await page.locator('[data-test="username"]').fill('');
  await page.locator('[data-test="password"]').fill('');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText(' Username is required');
});