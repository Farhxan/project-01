// playwright.config.js
const { defineConfig } = require('@playwright/test');


module.exports = defineConfig({
  testDir: './tests', // Look for tests in the 'tests' folder
  timeout: 30 * 1000,
  fullyParallel: true,      // Allow tests in different files to run in parallel
  workers: 3,                 // ⬅️ Run up to 3 parallel browser processes
  reporter: [["allure-playwright", { resultsDir: "allure-results" }], ["html"]],
  use: {
    headless: true,
    // ⬅️ Base URL can be changed by setting the environment variable BASE_URL
    baseURL: process.env.BASE_URL || 'https://example.com', 
    trace: 'on-first-retry',
  },
  // ⬅️ Define the 3 browser environments (Projects)
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox',  use: { browserName: 'firefox' } },
    { name: 'webkit',   use: { browserName: 'webkit' } }
  ]
});
