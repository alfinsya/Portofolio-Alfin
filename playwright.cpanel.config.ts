import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./cpanel-tests",
  workers: 1,
  reporter: "list",
  timeout: 45000,
  use: {
    baseURL: "http://127.0.0.1:3101",
    channel: process.env.PLAYWRIGHT_CHANNEL ?? (process.platform === "win32" ? "msedge" : undefined),
    headless: true,
    viewport: { width: 1440, height: 1000 },
    colorScheme: "dark",
    contextOptions: { reducedMotion: "reduce" },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "python -m http.server 3101 --bind 127.0.0.1 --directory cpanel-dist",
    url: "http://127.0.0.1:3101",
    reuseExistingServer: false,
    timeout: 15000,
  },
});
