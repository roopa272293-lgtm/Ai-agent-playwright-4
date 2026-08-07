const { expect } = require('@playwright/test');

class DashboardPage {
  constructor(page) {
    this.page = page;
  }

  async expectDashboardVisible() {
    await expect(this.page).toHaveURL(/dashboard/);
  }
}

module.exports = { DashboardPage };