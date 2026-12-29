import { expect, test } from "@playwright/test";
import { CerebrumLoginPage } from "../../src/cerebrum/pages/login.page";

test.use({ baseURL: "https://cerebrumhc.com/" });

test("Cerebrum user can log in", async ({ page }) => {
  const username = process.env.CEREBRUM_USERNAME;
  const password = process.env.CEREBRUM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      "Set CEREBRUM_USERNAME and CEREBRUM_PASSWORD in .env to run Cerebrum tests.",
    );
  }

  await CerebrumLoginPage.open(page);
  await CerebrumLoginPage.login(page, username, password);

  await CerebrumLoginPage.selectOnlineMode(page);
  await expect(page.getByText("Today's Appointments", { exact: true })).toBeVisible();
});