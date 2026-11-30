import { expect, test as base } from '@playwright/test';

export type AppOptions = { appName: 'naive' | 'optimized' };

type AppFixture = {
  openApp: (path?: string) => Promise<void>;
};

export const test = base.extend<AppFixture & AppOptions>({
  appName: ['naive', { option: true }],
  openApp: async ({ page, appName }, provide) => {
    const failures: string[] = [];
    page.on('pageerror', (error) => failures.push(error.message));
    await provide(async (path = '') => {
      await page.goto(`/perf-lab/${appName}/${path}`);
      await page.getByRole('main').waitFor();
    });
    expect(failures).toEqual([]);
  },
});

export { expect };
