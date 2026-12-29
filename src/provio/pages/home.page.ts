import type { Page } from "@playwright/test";
import homeLocatorsJSON from "../locators/home.locators.json";

type LocatorMap = Record<string, string>;


const loc = homeLocatorsJSON as typeof homeLocatorsJSON & LocatorMap;

export class HomePage {
  constructor(private readonly page: Page) {}


  static async open(page: Page) {
    await page.goto("/");
    await page.waitForLoadState("load");
  }

  static async clickLoginButton(page: Page) {
    await page.locator(loc.loginButton).click();
  }
}
