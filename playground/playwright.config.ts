import { fileURLToPath } from "node:url"

import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "./e2e",
  outputDir: "./output/playwright",
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: ["--disable-features=AutofillAiWalletPrivatePasses,AutofillAmbientAutofill"],
        },
      },
    },
    {
      name: "webkit",
      grepInvert: /visual baseline|catalog route sweep/,
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "firefox",
      grepInvert: /visual baseline|catalog route sweep/,
      use: { ...devices["Desktop Firefox"] },
    },
  ],
  // Linux runners start from a clean checkout. Keep their reviewed images
  // separate from local captures because font metrics vary across platforms.
  snapshotPathTemplate: process.platform === "linux"
    ? "{testDir}/__screenshots__/linux/{arg}{ext}"
    : "{testDir}/__screenshots__/{arg}{ext}",
  expect: {
    toHaveScreenshot: {
      // Hides the sticky docs top bar, which otherwise paints over any example
      // taller than the window when Playwright captures it.
      stylePath: fileURLToPath(new URL("./e2e/screenshot.css", import.meta.url)),
    },
  },
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "http://127.0.0.1:41773",
    colorScheme: "light",
    locale: "en-US",
    reducedMotion: "reduce",
    timezoneId: "Africa/Cairo",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev -- --port 41773",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    url: "http://127.0.0.1:41773",
  },
})
