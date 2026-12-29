import { expect, test } from "@playwright/test";
import { HomePage } from "../../src/provio/pages/home.page";

test("homepage displays the Provio Solutions title", async ({ page }) => {
  await HomePage.open(page);

  // Assert the site logo/title is visible
  const siteTitle = page.getByRole("img", { name: "Provio Solutions Logo" });
  await expect(siteTitle).toBeVisible();

  // Also assert the site text
  await expect(page.getByText("Provio Solutions")).toBeVisible();
});
