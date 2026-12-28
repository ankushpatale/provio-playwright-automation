import type { Page } from "@playwright/test";
import loginLocators from "../locators/login.locators.json";

export class LoginPage {
  constructor(private readonly page: Page) {}

  get locators() {
    return {
      usernameInput: this.page.locator(loginLocators.usernameInput),
      passwordInput: this.page.locator(loginLocators.passwordInput),
      loginButton: this.page.getByRole("button", {
        name: loginLocators.loginButtonName,
      }),
    };
  }

  async open() {
    await this.page.goto("/login");
  }

  async login(username: string, password: string) {
    await this.locators.usernameInput.fill(username);
    await this.locators.passwordInput.fill(password);
    await this.locators.loginButton.click();
  }
}
