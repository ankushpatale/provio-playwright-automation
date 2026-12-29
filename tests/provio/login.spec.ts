import { test } from "@playwright/test";
import { DashboardPage } from "../../src/provio/pages/dashboard.page";
import { loginAsTestUser } from "../../src/provio/helpers/auth";

test("user can log in from the homepage", async ({ page }) => {
  await loginAsTestUser(page);
});

test("user can log out", async ({ page }) => {
  await loginAsTestUser(page);

  await DashboardPage.logout(page);

});
