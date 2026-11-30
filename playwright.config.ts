import { defineConfig } from '@playwright/test';
import type { AppOptions } from './tests/e2e/fixtures';

const isCi = Boolean(process.env.CI);

export default defineConfig<AppOptions>({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  workers: isCi ? 2 : 3,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: isCi ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    viewport: { width: 1440, height: 900 },
    locale: 'tr-TR',
  },
  projects: [
    { name: 'naive', use: { browserName: 'chromium', appName: 'naive' } },
    { name: 'optimized', use: { browserName: 'chromium', appName: 'optimized' } },
  ],
  webServer: {
    command: 'node benchmarks/serve.mjs',
    url: 'http://127.0.0.1:4173/perf-lab/',
    reuseExistingServer: !isCi,
  },
});
