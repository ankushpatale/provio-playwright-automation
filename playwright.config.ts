import { defineConfig } from "@playwright/test";
import { config as loadEnv } from "dotenv";
import path from "node:path";

loadEnv({ path: path.resolve(__dirname, ".env") });

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: process.env.BASE_URL ?? "https://proviosolutions.com/",
    headless: false,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    // {
    //   name: "chromium",
    //   use: {
    //     browserName: "chromium",
    //     viewport: null,
    //     launchOptions: {
    //       args: ["--start-maximized"],
    //     },
    //   },
    // },
    {
      name: "firefox",
      use: {
        browserName: "firefox",
        viewport: null,
        launchOptions: {
          args: ["--start-maximized"],
        },
      },
    },
  ],
});
