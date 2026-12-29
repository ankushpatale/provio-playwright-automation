import type { Page } from "@playwright/test";
import loginLocatorsJSON from "../locators/login.locators.json";

type LocatorMap = Record<string, string>;

const loc = loginLocatorsJSON as typeof loginLocatorsJSON & LocatorMap;

export class CerebrumLoginPage {
  static async open(page: Page) {
    await page.goto("/");
  }

  static async login(page: Page, username: string, password: string) {
    await page.locator(loc.usernameInput).first().fill(username);
    await page.locator(loc.passwordInput).fill(password);
    await page
      .getByRole("button", { name: loc.loginButtonName, exact: true })
      .click();
  }

  static async selectOnlineMode(page: Page) {
    await page
      .getByRole("button", { name: loc.onlineModeButtonName, exact: true })
      .click();
  }
}
