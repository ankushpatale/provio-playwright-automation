import { expect, type Page } from "@playwright/test";
import { HomePage } from "../../src/pages/home.page";
import { LoginPage } from "../../src/pages/login.page";

export async function loginAsTestUser(page: Page) {
  const username = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;

  if (!username || !password) {
    throw new Error("Set TEST_USERNAME and TEST_PASSWORD in .env to run authenticated tests.");
  }

  await HomePage.open(page);
  await HomePage.clickLoginButton(page);
  await expect(page).toHaveURL(/\/login\/?$/);
  await LoginPage.login(page, username, password);
  await expect(page).not.toHaveURL(/\/login\/?$/);
}
