import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

const PRODUCTION_ROOT = '/perf-lab';
const DEV_PORTS = { naive: 5173, optimized: 5174 };

export function createAppConfig({ variant, appUrl, build = {}, plugins = [] }) {
  const sibling = variant === 'naive' ? 'optimized' : 'naive';

  return ({ command }) => {
    const isBuild = command === 'build';
    const base = isBuild ? `${PRODUCTION_ROOT}/${variant}/` : '/';
    const siblingBase = isBuild
      ? `${PRODUCTION_ROOT}/${sibling}/`
      : `http://localhost:${DEV_PORTS[sibling]}/`;

    return {
      base,
      plugins: [react(), tailwindcss(), ...plugins],
      define: {
        __SIBLING_BASE__: JSON.stringify(siblingBase),
        __VARIANT__: JSON.stringify(variant),
      },
      resolve: {
        alias: [
          { find: '@', replacement: fileURLToPath(new URL('./src', appUrl)) },
          { find: /^react-dom\/client$/, replacement: 'react-dom/profiling' },
        ],
        dedupe: ['react', 'react-dom'],
      },
      esbuild: { drop: isBuild ? ['console', 'debugger'] : [], legalComments: 'none' },
      worker: { format: 'es' },
      server: { port: DEV_PORTS[variant], strictPort: true },
      build: { target: 'es2022', manifest: true, reportCompressedSize: false, ...build },
    };
  };
}
