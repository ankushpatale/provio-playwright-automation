import type { Page } from "@playwright/test";
import dashboardLocators from "../locators/dashboard.locators.json";

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get locators() {
    return {
      accountMenuToggle: this.page.locator(dashboardLocators.accountMenuToggle),
      logoutControl: this.page.getByText(dashboardLocators.logoutControlText, {
        exact: true,
      }),
      headerToggler: this.page.locator(dashboardLocators.headerToggler),
      analyticsNavigationLink: this.page.getByRole("link", {
        name: dashboardLocators.analyticsNavigationLinkName,
        exact: true,
      }),
      analyticsTab: this.page.getByRole("button", {
        name: dashboardLocators.analyticsTabName,
        exact: true,
      }),
      tasksTab: this.page.getByRole("button", {
        name: dashboardLocators.tasksTabName,
        exact: true,
      }),
    };
  }

  async toggleSidebar() {
    await this.locators.headerToggler.click();
  }

  async openAnalytics() {
    await this.locators.analyticsNavigationLink.click();
    await this.page.waitForURL(/\/home\/analytics\/?$/);
    await this.page.locator(".dashboard-tabs").waitFor({ state: "visible" });
  }

  async logout() {
    await this.locators.accountMenuToggle.click();
    await this.locators.logoutControl.click();
    await this.page.waitForURL(/\/login\/?$/);
  }
}
