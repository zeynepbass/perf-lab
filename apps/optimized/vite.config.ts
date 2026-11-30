import { createAppConfig } from '@perf-lab/config/vite';
import { defineConfig } from 'vite';

export default defineConfig(
  createAppConfig({
    variant: 'optimized',
    appUrl: import.meta.url,
    build: {
      rollupOptions: {
        output: {
          manualChunks: (id) =>
            /node_modules\/(react|react-dom|react-router|scheduler)\//.test(id)
              ? 'vendor'
              : undefined,
        },
      },
    },
  }),
);
