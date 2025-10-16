// utils/login.js
export async function login(page) {
  const { APP_URL, APP_USERNAME, APP_PASSWORD } = process.env;

  if (!APP_USERNAME || !APP_PASSWORD)
    throw new Error("Missing APP_USERNAME or APP_PASSWORD in .env");

  await page.goto(APP_URL);
  await page.fill("#username", APP_USERNAME);
  await page.fill("#password", APP_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForSelector("h1.text-xl.font-semibold.text-gray-900", { timeout: 10000 });
}

