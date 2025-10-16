// playwright.config.js
import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: process.env.APP_URL,
    headless: true,
    screenshot: "only-on-failure",
    video: "on-first-retry",
  },
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
});
