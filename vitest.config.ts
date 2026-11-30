import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const domSetup = fileURLToPath(new URL('./packages/config/vitest/setup.ts', import.meta.url));

const appProject = (app: string) => ({
  define: { __SIBLING_BASE__: JSON.stringify('/sibling/') },
  resolve: {
    alias: { '@': fileURLToPath(new URL(`./apps/${app}/src`, import.meta.url)) },
    dedupe: ['react', 'react-dom', 'react-router'],
  },
  test: {
    name: app,
    include: [`apps/${app}/src/**/*.test.{ts,tsx}`],
    environment: 'jsdom',
    globals: true,
    testTimeout: 15_000,
    setupFiles: [domSetup],
  },
});

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'json-summary', 'html'],
      include: ['packages/{ui,data}/src/**/*.{ts,tsx}', 'apps/*/src/**/*.{ts,tsx}'],
      exclude: [
        '**/*.stories.tsx',
        '**/*.test.{ts,tsx}',
        '**/index.ts',
        '**/*.d.ts',
        '**/main.tsx',
      ],
      thresholds: { statements: 80, branches: 80, functions: 80, lines: 80 },
    },
    projects: [
      appProject('naive'),
      appProject('optimized'),
      { test: { name: 'scripts', include: ['scripts/**/*.test.mjs'], environment: 'node' } },
      {
        test: {
          name: 'data',
          include: ['packages/data/src/**/*.test.ts'],
          environment: 'node',
          globals: true,
        },
      },
      {
        test: {
          name: 'ui',
          include: ['packages/ui/src/**/*.test.{ts,tsx}'],
          environment: 'jsdom',
          globals: true,
          setupFiles: [domSetup],
        },
      },
    ],
  },
});
