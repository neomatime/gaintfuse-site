import { defineConfig } from "@playwright/test";

const port = 3218;

/** Runs against the production build (`pnpm build` first) using the system's Edge. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  reporter: [["list"]],
  timeout: 60_000,
  use: { baseURL: `http://127.0.0.1:${port}`, channel: process.env.CI ? undefined : "msedge" },
  webServer: {
    command: `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
});
