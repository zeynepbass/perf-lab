import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const domHazirligi = fileURLToPath(
  new URL('./paketler/yapilandirma/vitest/kurulum.ts', import.meta.url),
);

const uygulamaProjesi = (uygulama: string) => ({
  define: { __KARDES_TABANI__: JSON.stringify('/kardes/') },
  resolve: {
    alias: { '@': fileURLToPath(new URL(`./uygulamalar/${uygulama}/kaynak`, import.meta.url)) },
    dedupe: ['react', 'react-dom', 'react-router'],
  },
  test: {
    name: uygulama,
    include: [`uygulamalar/${uygulama}/kaynak/**/*.test.{ts,tsx}`],
    environment: 'jsdom',
    globals: true,
    testTimeout: 15_000,
    setupFiles: [domHazirligi],
  },
});

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'json-summary', 'html'],
      include: [
        'paketler/{arayuz,veri}/kaynak/**/*.{ts,tsx}',
        'uygulamalar/*/kaynak/**/*.{ts,tsx}',
      ],
      exclude: ['**/*.stories.tsx', '**/*.test.{ts,tsx}', '**/index.ts', '**/*.d.ts', '**/ana.tsx'],
      thresholds: { statements: 80, branches: 80, functions: 80, lines: 80 },
    },
    projects: [
      uygulamaProjesi('yavas'),
      uygulamaProjesi('hizli'),
      { test: { name: 'betikler', include: ['betikler/**/*.test.mjs'], environment: 'node' } },
      {
        test: {
          name: 'veri',
          include: ['paketler/veri/kaynak/**/*.test.ts'],
          environment: 'node',
          globals: true,
        },
      },
      {
        test: {
          name: 'arayuz',
          include: ['paketler/arayuz/kaynak/**/*.test.{ts,tsx}'],
          environment: 'jsdom',
          globals: true,
          setupFiles: [domHazirligi],
        },
      },
    ],
  },
});
