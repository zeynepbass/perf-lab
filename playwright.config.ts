import { defineConfig } from '@playwright/test';
import type { UygulamaSecenekleri } from './testler/uctan-uca/duzenekler';

const surekliButunlesmeMi = Boolean(process.env.CI);

export default defineConfig<UygulamaSecenekleri>({
  testDir: './testler/uctan-uca',
  fullyParallel: true,
  forbidOnly: surekliButunlesmeMi,
  retries: surekliButunlesmeMi ? 1 : 0,
  workers: surekliButunlesmeMi ? 2 : 3,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: surekliButunlesmeMi ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    viewport: { width: 1440, height: 900 },
    locale: 'tr-TR',
  },
  projects: [
    { name: 'yavas', use: { browserName: 'chromium', uygulamaAdi: 'yavas' } },
    { name: 'hizli', use: { browserName: 'chromium', uygulamaAdi: 'hizli' } },
  ],
  webServer: {
    command: 'node olcumler/sun.mjs',
    url: 'http://127.0.0.1:4173/perf-lab/',
    reuseExistingServer: !surekliButunlesmeMi,
  },
});
