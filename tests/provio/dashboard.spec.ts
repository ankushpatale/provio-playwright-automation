import { expect, test } from "@playwright/test";
import { DashboardPage } from "../../src/provio/pages/dashboard.page";
import { loginAsTestUser } from "../../src/provio/helpers/auth";

test.describe("Dashboard Page Tests", () => {
  test.setTimeout(60_000);
  test.describe.configure({ mode: "serial" });
  test.beforeEach(async ({ page }) => {
    console.log("Step 1: Log in as the test user");
    await loginAsTestUser(page);
    console.log("Step 2: Toggle the sidebar");
    await DashboardPage.toggleSidebar(page);
  });

  test("Analytics tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Analytics tab");
    await DashboardPage.openTab(page, "Analytics");
    console.log("Step 4: Verify the Analytics URL");
    await expect(page).toHaveURL(/\/home\/analytics\/?$/);
  });

  test("Dashboard tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Dashboard tab");
    await DashboardPage.openTab(page, "Dashboard");
    // Add assertions to verify the dashboard tab state if needed
  });

  test("Scheduler tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Scheduler tab");
    await DashboardPage.openTab(page, "Scheduler");
    // Add assertions to verify the scheduler tab state if needed
  });

  test("Patients tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Patients tab");
    await DashboardPage.openTab(page, "Patients");
    // Add assertions to verify the patients tab state if needed
  });

  test("Scheduled Appointments tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Scheduled Appointments tab");
    await DashboardPage.openTab(page, "Scheduled Appointments");
    // Add assertions to verify the scheduled appointments tab state if needed
  });

  test("All Charts tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the All Charts tab");
    await DashboardPage.openTab(page, "All Charts");
    // Add assertions to verify the all charts tab state if needed
  });

  test("Orders Summary tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Orders Summary tab");
    await DashboardPage.openTab(page, "Orders Summary");
    // Add assertions to verify the orders summary tab state if needed
  });

  test("Call Center tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Call Center tab");
    await DashboardPage.openTab(page, "Call Center");
    // Add assertions to verify the call center tab state if needed
  });

  test("Master Databases tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Master Databases tab");
    await DashboardPage.openTab(page, "Master Databases");
    // Add assertions to verify the master databases tab state if needed
  });

  test("Facility tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Facility tab");
    await DashboardPage.openTab(page, "Facility");
    // Add assertions to verify the facility tab state if needed
  });

  test("Credentialing tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Credentialing tab");
    await DashboardPage.openTab(page, "Credentialing");
    // Add assertions to verify the credentialing tab state if needed
  });

  test("Provider tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Provider tab");
    await DashboardPage.openTab(page, "Provider");
    // Add assertions to verify the provider tab state if needed
  });

  test("HRM tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the HRM tab");
    await DashboardPage.openTab(page, "HRM");
    // Add assertions to verify the HRM tab state if needed
  });

  test("Login tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Login tab");
    await DashboardPage.openTab(page, "Login");
    // Add assertions to verify the login tab state if needed
  });

  test("Forms tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Forms tab");
    await DashboardPage.openTab(page, "Forms");
    // Add assertions to verify the forms tab state if needed
  });

  test("Task Management tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Task Management tab");
    await DashboardPage.openTab(page, "Task Management");
    // Add assertions to verify the task management tab state if needed
  });

  test("Cerebrum Chat tab opens correctly", async ({ page }) => {
    console.log("Step 3: Open the Cerebrum Chat tab");
    await DashboardPage.openTab(page, "Cerebrum Chat");
    // Add assertions to verify the cerebrum chat tab state if needed
  });

  // test("Activity Logs tab opens correctly", async ({ page }) => {
  //   console.log("Step 3: Open the Activity Logs tab");
  //   await DashboardPage.openTab(page, "Activity Logs");
  //   // Add assertions to verify the activity logs tab state if needed
  // });
});


