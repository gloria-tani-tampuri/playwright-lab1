import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Warm-up Tests', () => {
  
  test('TC_W001: Launch Sauce Demo and validate title', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    
    await expect(page).toHaveTitle(/Swag Labs/);
    
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();
  });

  test('TC_W002: Perform valid login and verify redirection', async ({ page }) => {
    // Navigate to Sauce Demo
    await page.goto('https://www.saucedemo.com');
    
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    
    await expect(page).toHaveURL(/inventory.html/);
    
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('TC_W003: Verify page elements are present', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    
    await expect(page.locator('.login_logo')).toBeVisible();
    await expect(page.locator('.login_credentials')).toBeVisible();
    await expect(page.locator('.login_password')).toBeVisible();
  });
});