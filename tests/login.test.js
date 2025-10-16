// tests/login.test.js
import { test, expect } from "@playwright/test";
import { login } from "../utils/login.js";

test.describe("Authentication Tests", () => {
  test("Login to Asana Demo App", async ({ page }) => {
    await login(page);

    // Verify successful login by checking main page header
    const mainHeader = page.locator("h1.text-xl.font-semibold.text-gray-900");
    await expect(mainHeader).toHaveText("Web Application");
  });
});

