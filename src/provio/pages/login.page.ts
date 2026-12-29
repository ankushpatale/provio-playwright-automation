import type { Page } from "@playwright/test";
import loginLocatorsJSON from "../locators/login.locators.json";

type LocatorMap = Record<string, string>;



const loc = loginLocatorsJSON as typeof loginLocatorsJSON & LocatorMap;

export class LoginPage {
  constructor(private readonly page: Page) {}


  async open() {
    await this.page.goto("/login");
  }

  static async login(page: Page, username: string, password: string) {
    await page.locator(loc.usernameInput).fill(username);
    await page.locator(loc.passwordInput).fill(password);
    await page.getByRole("button", { name: loc.loginButtonName }).click();
  }
}
