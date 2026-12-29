import type { Page } from "@playwright/test";
import dashboardLocatorsJSON from "../locators/dashboard.locators.json";

type LocatorMap = Record<string, string>;

const loc = dashboardLocatorsJSON as typeof dashboardLocatorsJSON & LocatorMap;

export class DashboardPage {
  constructor(private readonly page: Page) {}

  static async toggleSidebar(page: Page) {
    await page.locator(loc.headerToggler).click();
  }

  static async openTab(page: Page, tabName: string) {
    const selector = loc.tabNavLinkPattern.replace("%s", tabName);
    await page.locator(selector).click();
  }

  static async openAnalytics(page: Page) {
    await page.locator(loc.analyticsNavigationLink).click();
    await page.waitForURL(/\/home\/analytics\/?$/);
    await page.locator(".dashboard-tabs").waitFor({ state: "visible" });
  }

  static async logout(page: Page) {
    await page.locator(loc.accountMenuToggle).click();
    await page.getByText(loc.logoutControlText, { exact: true }).click();
    await page.waitForURL(/\/login\/?$/);
  }

}
