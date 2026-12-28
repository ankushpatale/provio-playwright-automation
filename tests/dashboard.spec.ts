import { expect, test } from "@playwright/test";
import { DashboardPage } from "../src/pages/dashboard.page";
import { loginAsTestUser } from "./helpers/auth";

test("Analytics tab is visible after login", async ({ page }) => {
  test.setTimeout(60_000);
  await loginAsTestUser(page);
  const dashboardPage = new DashboardPage(page);

  await dashboardPage.openAnalytics();
  await expect(dashboardPage.locators.analyticsTab).toBeVisible();
});

test("Tasks tab is visible after login", async ({ page }) => {
  test.setTimeout(60_000);
  await loginAsTestUser(page);
  const dashboardPage = new DashboardPage(page);
  await dashboardPage.toggleSidebar(); // Ensure the sidebar is open before navigating to Analytics

  await dashboardPage.openAnalytics();
  await expect(dashboardPage.locators.tasksTab).toBeVisible();
});
