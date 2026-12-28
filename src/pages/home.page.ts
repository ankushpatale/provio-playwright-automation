import type { Page } from "@playwright/test";
import homeLocators from "../locators/home.locators.json";

export class HomePage {
  constructor(private readonly page: Page) {}

  get locators() {
    return {
      siteTitle: this.page.getByText(homeLocators.siteTitle, {
        exact: true,
      }),
      loginButton: this.page.locator(homeLocators.loginButton),
    };
  }

  async open() {
    await this.page.goto("/");
    await this.page.waitForLoadState("load");
  }

  async clickLoginButton() {
    await this.locators.loginButton.click();
  }
}
