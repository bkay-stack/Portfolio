import { defineConfig, devices } from "@playwright/test";

// Its own port, so a running "npm run dev" is left alone.
const baseURL = "http://localhost:3100";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  // The intro is timed, so too many browsers at once would slow it down.
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL, screenshot: "only-on-failure" },
  projects: [
    { name: "chrome", use: devices["Desktop Chrome"] },
    { name: "safari", use: devices["Desktop Safari"] },
    { name: "android", use: devices["Pixel 7"] },
    { name: "iphone", use: devices["iPhone 15"] },
  ],
  // Tests run on the production build, the same thing visitors get.
  webServer: {
    command: "npm run build && npm run start -- --port 3100",
    url: baseURL,
    timeout: 180_000,
    reuseExistingServer: false,
  },
});
