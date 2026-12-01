import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

const YAYIN_KOKU = '/perf-lab';
const GELISTIRME_KAPILARI = { yavas: 5173, hizli: 5174 };

export function uygulamaYapilandirmasiOlustur({
  surum,
  uygulamaAdresi,
  derleme = {},
  eklentiler = [],
}) {
  const kardes = surum === 'yavas' ? 'hizli' : 'yavas';

  return ({ command: komut }) => {
    const derlemeMi = komut === 'build';
    const taban = derlemeMi ? `${YAYIN_KOKU}/${surum}/` : '/';
    const kardesTabani = derlemeMi
      ? `${YAYIN_KOKU}/${kardes}/`
      : `http://localhost:${GELISTIRME_KAPILARI[kardes]}/`;

    return {
      base: taban,
      plugins: [react(), tailwindcss(), ...eklentiler],
      publicDir: 'sabit',
      define: {
        __KARDES_TABANI__: JSON.stringify(kardesTabani),
        __SURUM__: JSON.stringify(surum),
      },
      resolve: {
        alias: [
          { find: '@', replacement: fileURLToPath(new URL('./kaynak', uygulamaAdresi)) },
          { find: /^react-dom\/client$/, replacement: 'react-dom/profiling' },
        ],
        dedupe: ['react', 'react-dom'],
      },
      esbuild: { drop: derlemeMi ? ['console', 'debugger'] : [], legalComments: 'none' },
      worker: { format: 'es' },
      server: { port: GELISTIRME_KAPILARI[surum], strictPort: true },
      build: { target: 'es2022', manifest: true, reportCompressedSize: false, ...derleme },
    };
  };
}
