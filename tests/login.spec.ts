import { expect, test } from "@playwright/test";
import { DashboardPage } from "../src/pages/dashboard.page";
import { loginAsTestUser } from "./helpers/auth";
import { LoginPage } from "../src/pages/login.page";
//
test("user can log in from the homepage", async ({ page }) => {
  await loginAsTestUser(page);
});

test("user can log out", async ({ page }) => {
  await loginAsTestUser(page);

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.logout();

  const loginPage = new LoginPage(page);
  await expect(loginPage.locators.usernameInput).toBeVisible();
  await expect(loginPage.locators.passwordInput).toBeVisible();
});
