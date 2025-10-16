// tests/dataDriven.test.js
import { test, expect } from "@playwright/test";
import { login } from "../utils/login.js";
import testData from "../data/testCases.json" assert { type: "json" };

test.describe("Task Board Tests", () => {
  for (const data of testData) {
    test(`Verify "${data.task}" in ${data.application}`, async ({ page }) => {
      // Step 1: Login
      await login(page);

      // Step 2: Click the correct project button
      await page.click(`button:has(h2:has-text("${data.application}"))`);

      // Step 3: Wait for the board to load
      await page.waitForSelector(`h3:has-text("${data.task}")`);

      // Step 4: Locate and verify task card
      const taskCard = page.locator(`div.bg-white:has(h3:has-text("${data.task}"))`);
      await expect(taskCard).toBeVisible();

      // Step 5: Verify tags
      for (const tag of data.tags) {
        await expect(taskCard.locator(`span:has-text("${tag}")`)).toBeVisible();
      }
    });
  }
});
