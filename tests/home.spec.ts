import { expect, test } from "@playwright/test";
import { HomePage } from "../src/pages/home.page";

test("homepage displays the Provio Solutions title", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await page.waitForTimeout(2000); // Wait for 1 second to ensure the page is fully loaded

  await expect(homePage.locators.siteTitle).toBeVisible();
});
