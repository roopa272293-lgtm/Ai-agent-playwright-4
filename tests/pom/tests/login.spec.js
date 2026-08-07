const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { DashboardPage } = require('../pages/dashboardPage');

test.describe('OrangeHRM valid login flow', () => {
  test('login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.expectPageLoaded();
    await loginPage.loginAs('Admin', 'admin123');

    try {
      await dashboardPage.expectDashboardVisible();
    } catch (error) {
      let currentUrl = 'unknown';
      let bodyText = 'unavailable';

      try {
        currentUrl = page.url();
        bodyText = await page.locator('body').innerText();
      } catch (inspectionError) {
        bodyText = 'page context closed during inspection';
      }

      throw new Error(`Login did not reach the dashboard. Current URL: ${currentUrl}\nBody text: ${bodyText}`);
    }

    await expect(page).toHaveURL(/dashboard/);
  });
});